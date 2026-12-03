import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import ts from "typescript";

const require = createRequire(import.meta.url);
const { NextRequest } = require("next/server");
const root = fileURLToPath(new URL("../", import.meta.url));
const capture = {
  email: "lead+rpc@example.com",
  capture_id: "00000000-0000-4000-8000-000000000001",
  requestId: "looked-up-request",
};
const testEnv = { NEXT_PUBLIC_API_URL: "https://api.example.com/", BBF_X_API_KEY: "test-internal-key" };
const json = (body, status = 200) => Response.json(body, { status });
const thankYouMessage = "Recebemos sua resposta e vamos analisar para entregar um conteúdo memorável para você.";

// Exercise the real TS modules with network/hooks replaced; no build output or real API calls.
function loadModule(relativePath, { globals = {}, mocks = {} } = {}) {
  const cache = new Map();
  function load(filename) {
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = { exports: {} };
    cache.set(filename, module);
    const { outputText } = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    });
    const localRequire = (name) => {
      if (Object.hasOwn(mocks, name)) return mocks[name];
      if (name.startsWith("@/")) return load(path.join(root, `${name.slice(2)}.ts`));
      if (name === "./container") return load(path.join(path.dirname(filename), "container.tsx"));
      if (name.startsWith(".")) return load(path.resolve(path.dirname(filename), `${name}.ts`));
      return require(name);
    };
    const run = runInNewContext(`(function(require, module, exports) { ${outputText}\n})`, {
      URL, URLSearchParams, Request, Response, AbortSignal, Error, console, ...globals,
    }, { filename });
    run(localRequire, module, module.exports);
    return module.exports;
  }
  return load(path.join(root, relativePath));
}

function route(fetch, env = testEnv) {
  return loadModule("app/api/capture/lookup/route.ts", { globals: { fetch, process: { env } } }).GET;
}
const request = (query) => new NextRequest(`http://localhost/api/capture/lookup?${query}`);

test("proxy keeps the key on the server, encodes email, fixes launch/season and strips extra fields", async () => {
  const calls = [];
  const get = route(async (url, options) => {
    calls.push({ url, options });
    return json({ ...capture, extra: "must-not-be-exposed" });
  });
  const response = await get(request(`email=${encodeURIComponent(` ${capture.email} `)}&launch=OTHER&season=OTHER`));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), capture);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.pathname, "/capture/lookup");
  assert.equal(calls[0].url.searchParams.get("email"), capture.email);
  assert.equal(calls[0].url.searchParams.get("launch"), "BLD");
  assert.equal(calls[0].url.searchParams.get("season"), "JAN27");
  assert.equal(calls[0].options.headers["x-api-key"], "test-internal-key");
  assert.equal(calls[0].options.cache, "no-store");
  assert(calls[0].options.signal instanceof AbortSignal);
});

test("proxy rejects invalid emails or missing configuration before contacting the backend", async () => {
  let calls = 0;
  const fetch = async () => { calls++; return json(capture); };
  for (const query of ["", "email=invalid", "email="]) {
    assert.equal((await route(fetch)(request(query))).status, 400);
  }
  for (const env of [{}, { NEXT_PUBLIC_API_URL: testEnv.NEXT_PUBLIC_API_URL }, { BBF_X_API_KEY: "key" }]) {
    assert.equal((await route(fetch, env)(request(`email=${encodeURIComponent(capture.email)}`))).status, 500);
  }
  assert.equal(calls, 0);
});

test("proxy preserves 404, accepts null requestId, and hides upstream failures", async () => {
  const req = () => request(`email=${encodeURIComponent(capture.email)}`);
  const missing = await route(async () => json({ message: "internal details" }, 404))(req());
  assert.equal(missing.status, 404);
  assert.match((await missing.json()).message, /Não encontramos um cadastro/);
  const found = await route(async () => json({ ...capture, requestId: null }))(req());
  assert.equal(found.status, 200);
  assert.equal((await found.json()).requestId, null);
  for (const fetch of [
    async () => json({ secret: "upstream-secret" }, 401),
    async () => json({ secret: "upstream-secret" }, 500),
    async () => json({ ...capture, email: "different@example.com" }),
    async () => json({ ...capture, capture_id: undefined }),
    async () => new Response("not-json"),
    async () => { throw new Error("upstream-secret"); },
  ]) {
    const response = await route(fetch)(req());
    assert.equal(response.status, 502);
    assert.equal((await response.text()).includes("upstream-secret"), false);
  }
});

test("browser service calls only the local proxy, without the API key", async () => {
  const service = loadModule("app/modules/lead-capture/lead-capture.service.ts", {
    globals: { fetch: async (url, options) => {
      const parsed = new URL(url, "http://localhost");
      assert.equal(parsed.pathname, "/api/capture/lookup");
      assert.equal(parsed.searchParams.get("email"), capture.email);
      assert.equal(parsed.searchParams.get("launch"), "BLD");
      assert.equal(parsed.searchParams.get("season"), "JAN27");
      assert.equal(options.headers, undefined);
      return json(capture);
    } },
  });
  assert.deepEqual(JSON.parse(JSON.stringify(await service.lookupLeadCapture(capture.email))), capture);
});

function createPage(fetch, { submitAnswers = async () => {} } = {}) {
  const states = [], dependencies = [], effects = [], requests = [], events = [], queryIds = [];
  let stateIndex = 0, effectIndex = 0, questionsRevision = 1;
  const browser = { location: { search: "?temperature=org&requestId=untrusted-url-id", href: "/bld-rpc" } };
  Object.defineProperty(browser, "localStorage", { get() { throw new Error("Unexpected localStorage access"); } });
  const react = {
    Suspense: "Suspense",
    useState(initial) {
      const index = stateIndex++;
      if (!(index in states)) states[index] = initial;
      return [states[index], (value) => { states[index] = typeof value === "function" ? value(states[index]) : value; }];
    },
    useRef(initial) {
      const index = stateIndex++;
      if (!(index in states)) states[index] = { current: initial };
      return states[index];
    },
    useEffect(callback, deps) {
      const index = effectIndex++;
      if (!dependencies[index] || deps.some((value, i) => value !== dependencies[index][i])) {
        dependencies[index] = deps;
        effects.push(callback);
      }
    },
    useMemo: (callback) => callback(), useCallback: (callback) => callback,
  };
  const element = (type, props) => ({ type, props });
  const question = { id: "age", key: "age", question: "Idade", inputType: "single", required: true, options: [{ value: "adult", label: "Adulto", optionId: "option-1", points: 170 }] };
  const mocks = {
    react, "react/jsx-runtime": { jsx: element, jsxs: element },
    "next/navigation": { useSearchParams: () => new URLSearchParams(browser.location.search) },
    "next/image": "img", "@/components/ui/button": { Button: "button" }, "@/app/components/custom-input": { CustomRadio: "radio" },
    "react-gtm-module": { dataLayer: ({ dataLayer }) => events.push(dataLayer) },
    "@/app/modules/format-request-error-message": { formatRequestErrorMessage: (error) => error.message },
    "@/app/modules/lead-score/hook/use-get-lead-score-questions": { useGetLeadScoreQuestions: (id) => {
      queryIds.push(id);
      return { data: id ? [question] : [], isPending: !id, isFetching: false, refetch: async () => {}, dataUpdatedAt: id ? questionsRevision : 0 };
    } },
    "@/app/modules/lead-score/hook/use-create-lead-score-start": { useCreateLeadScoreStart: () => ({ isPending: false, mutateAsync: async (payload) => { requests.push(payload); await submitAnswers(payload); } }) },
  };
  const module = loadModule("app/bld-rpc/page.tsx", { globals: { window: browser, fetch, console: { ...console, error() {} } }, mocks });
  const content = module.default().props.children.type;
  function render() {
    stateIndex = 0; effectIndex = 0;
    let tree = content();
    if (effects.length) { while (effects.length) effects.shift()(); tree = render(); }
    return tree;
  }
  const props = () => render().props;
  const nodes = () => {
    const tree = render();
    const flattened = [];
    function flatten(node) {
      if (Array.isArray(node)) node.forEach(flatten);
      else if (node && typeof node === "object") { flattened.push(node); flatten(node.props?.children); }
      else if (typeof node === "string") flattened.push(node);
    }
    flatten(tree.type(tree.props));
    return flattened;
  };
  const enterEmail = (value) => props().handleEmailChange(value);
  return { props, nodes, enterEmail, requests, events, queryIds, browser, refreshQuestions() { questionsRevision++; } };
}

test("quiz waits for lookup, prevents duplicate submissions, and uses the returned requestId", async () => {
  let calls = 0, resolveLookup;
  const pending = new Promise((resolve) => { resolveLookup = resolve; });
  const page = createPage(async () => { calls++; return pending; });
  assert.equal(page.props().isEmailStep, true);
  assert(!page.nodes().some((node) => typeof node === "string" && /WhatsApp|Clique aqui para entrar/.test(node)));
  assert(page.queryIds.every((id) => id === ""));
  await page.props().handleEmailContinue();
  assert(page.props().emailError);
  assert.equal(calls, 0);
  page.enterEmail(capture.email);
  const initial = page.props();
  const first = initial.handleEmailContinue();
  await initial.handleEmailContinue();
  assert.equal(calls, 1);
  assert.equal(page.props().isLookingUpEmail, true);
  assert.equal(page.props().isEmailStep, true);
  assert(page.nodes().includes("VERIFICANDO..."));
  assert(page.nodes().find((node) => node?.type === "input").props.disabled);
  page.enterEmail("different@example.com");
  assert.equal(page.props().email, capture.email);
  await page.props().handleNext();
  assert.equal(page.requests.length, 0);
  resolveLookup(json(capture)); await first;
  assert.equal(page.props().isEmailStep, false);
  assert.equal(page.props().isLookingUpEmail, false);
  page.props().handleAnswer("adult");
  await page.props().handleNext();
  assert.equal(page.requests.length, 1);
  assert.equal(page.requests[0].lead_registration_request_id, capture.requestId);
  assert.equal(page.requests[0].raw_payload.email, capture.email);
  assert.equal(page.events[0].totalScore, 170);
  assert.equal(Object.hasOwn(page.events[0], "email"), false);
  assert.equal(page.browser.location.href, "/bld-rpc");
  assert(page.nodes().includes("Muito obrigado!"));
  assert(page.nodes().includes(thankYouMessage));
  assert(!page.nodes().some((node) => node?.type === "button"));
  await page.props().handleNext();
  assert.equal(page.requests.length, 1);
  assert.equal(page.events.length, 1);
  page.refreshQuestions();
  assert(page.nodes().includes(thankYouMessage));
});

test("404 and network failures keep the email step open and allow retry", async () => {
  for (const failure of [async () => json({}, 404), async () => json({}, 502), async () => { throw new Error("network detail"); }]) {
    let calls = 0;
    const page = createPage(async () => ++calls === 1 ? failure() : json(capture));
    page.enterEmail(capture.email);
    await page.props().handleEmailContinue();
    assert.equal(page.props().isEmailStep, true);
    assert.equal(page.props().isLookingUpEmail, false);
    assert(page.props().emailError);
    assert.equal(page.props().emailError.includes("network detail"), false);
    assert(page.queryIds.every((id) => id === ""));
    assert(page.nodes().includes("TENTAR NOVAMENTE"));
    await page.props().handleEmailContinue();
    assert.equal(page.props().isEmailStep, false);
    assert.equal(calls, 2);
  }
});

test("a found capture with null requestId starts the quiz without reusing an ID from URL or a previous email", async () => {
  let calls = 0;
  const secondCapture = { ...capture, email: "another@example.com", requestId: null };
  const page = createPage(async () => json(++calls === 1 ? capture : secondCapture));
  page.enterEmail(capture.email); await page.props().handleEmailContinue();
  page.props().handleAnswer("adult");
  page.props().handleBack();
  page.enterEmail(secondCapture.email); await page.props().handleEmailContinue();
  assert.equal(page.props().isEmailStep, false);
  assert.equal(page.props().selectedSingleValue, "");
  page.props().handleAnswer("adult"); await page.props().handleNext();
  assert.equal(page.requests.length, 0);
  assert.equal(page.events.length, 1);
  assert.equal(page.browser.location.href, "/bld-rpc");
  assert(page.nodes().includes(thankYouMessage));
});

test("completion is shown only after submission succeeds, and a failed submission can be retried", async () => {
  let attempts = 0, finishSubmission;
  const pending = new Promise((resolve) => { finishSubmission = resolve; });
  const page = createPage(async () => json(capture), {
    submitAnswers: async () => {
      if (++attempts === 1) throw new Error("Falha ao enviar respostas.");
      await pending;
    },
  });
  page.enterEmail(capture.email); await page.props().handleEmailContinue();
  page.props().handleAnswer("adult");
  await page.props().handleNext();
  assert.equal(page.props().submitSuccess, false);
  assert.equal(page.props().submitError, "Falha ao enviar respostas.");
  assert(!page.nodes().includes(thankYouMessage));
  const completion = page.props().handleNext();
  assert(!page.nodes().includes(thankYouMessage));
  finishSubmission(); await completion;
  assert.equal(page.props().submitSuccess, true);
  assert(page.nodes().includes(thankYouMessage));
  assert.equal(page.browser.location.href, "/bld-rpc");
});
