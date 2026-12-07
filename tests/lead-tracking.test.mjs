import assert from "node:assert/strict";
import { createHash, webcrypto } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createContext, runInContext, runInNewContext } from "node:vm";
import { test } from "node:test";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL("../", import.meta.url));
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const plain = (value) => JSON.parse(JSON.stringify(value));
const lead = { email: "Lead@Example.COM", phone: "+1 202-555-0100" };

// Exercise the production modules/components without emitting files or contacting external services.
function loadModule(relativePath, globals = {}, mocks = {}) {
  const cache = new Map();
  const context = createContext({
    URL, URLSearchParams, TextEncoder, crypto: webcrypto, setTimeout, clearTimeout,
    console: { ...console, error() {}, log() {} }, ...globals,
  });
  function load(filename) {
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = { exports: {} };
    cache.set(filename, module);
    const { outputText } = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
      },
    });
    const localRequire = (name) => {
      if (Object.hasOwn(mocks, name)) return mocks[name];
      if (name.startsWith("@/") || name.startsWith(".")) {
        const base = name.startsWith("@/") ? path.join(root, name.slice(2)) : path.resolve(path.dirname(filename), name);
        const resolved = [base, `${base}.ts`, `${base}.tsx`].find(candidate => existsSync(candidate));
        return load(resolved);
      }
      return require(name);
    };
    runInContext(`(function(require, module, exports) { ${outputText}\n})`, context, { filename })(localRequire, module, module.exports);
    return module.exports;
  }
  return load(path.join(root, relativePath));
}

function browser(url = "https://bldrc.aliancadivergente.com.br/bldrc/v5/h0/default/f/?utm_source=meta&utm_campaign=blindado", autoFinish = true) {
  let current = new URL(url);
  const values = new Map();
  const location = {
    get href() { return current.href; },
    set href(value) { current = new URL(value, current); },
    get pathname() { return current.pathname; },
    get hostname() { return current.hostname; },
    get search() { return current.search; },
  };
  const dataLayer = [];
  dataLayer.push = function (event) {
    const length = Array.prototype.push.call(this, event);
    if (autoFinish) event.eventCallback?.();
    return length;
  };
  const localStorage = {
    get length() { return values.size; },
    key(index) { return [...values.keys()][index] ?? null; },
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, value); },
    removeItem(key) { values.delete(key); },
  };
  const window = { location, dataLayer, localStorage, history: { back() {} } };
  return { window, document: { referrer: "https://example.com/ad", cookie: "TrackAbleFBPh=552025550100; TrackAbleEmail=wrong%40example.com" }, navigator: { userAgent: "test" }, values };
}

function hooks() {
  const states = [];
  let cursor = 0;
  let effects = [];
  return {
    react: {
      useState(initial) {
        const index = cursor++;
        if (!(index in states)) states[index] = typeof initial === "function" ? initial() : initial;
        return [states[index], value => { states[index] = typeof value === "function" ? value(states[index]) : value; }];
      },
      useEffect(callback) { effects.push(callback); },
      useMemo(callback) { return callback(); },
      useCallback(callback) { return callback; },
      Suspense: "suspense",
    },
    render(Component) { cursor = 0; effects = []; return Component(); },
    flushEffects() { return effects.map(callback => callback()); },
  };
}

test("all page versions preserve the selected DDI, normalize email, and omit plain contacts", async () => {
  const { buildLeadTrackingContact } = loadModule("lib/tracking/lead-meta-tracking.ts");
  const { PHONE_DDI_OPTIONS } = loadModule("lib/config/phone-ddi-options.ts");
  for (const version of ["v5", "v6", "v7", "v8", "v9", "legacy"]) {
    const contact = await buildLeadTrackingContact({ ...lead, email: ` ${lead.email} ` }, version);
    assert.equal(contact.tracking_schema, "lead-v1");
    assert.equal(contact.tracking_version, version);
    assert.equal(contact.meta_pixel_id, "1420692253182696");
    assert.equal(contact.phone_sha256, sha256("12025550100"));
    assert.notEqual(contact.phone_sha256, sha256("552025550100"));
    assert.equal(contact.email_sha256, sha256("lead@example.com"));
    assert(!JSON.stringify(contact).includes(lead.phone));
    assert(!JSON.stringify(contact).includes(lead.email));
  }
  for (const { value: ddi } of PHONE_DDI_OPTIONS) {
    const contact = await buildLeadTrackingContact({ email: "", phone: `${ddi} 202-555-0100` }, "v5");
    assert.equal(contact.phone_sha256, sha256(`${ddi.slice(1)}2025550100`), ddi);
  }
  const brazil = await buildLeadTrackingContact({ email: "", phone: "+55 (31) 99999-0000" }, "v6");
  assert.equal(brazil.phone_sha256, sha256("5531999990000"));
});

test("missing contacts and unavailable crypto yield nulls, without fallback to plain values", async () => {
  const { buildLeadTrackingContact } = loadModule("lib/tracking/lead-meta-tracking.ts", { crypto: undefined });
  for (const contact of [lead, { email: " ", phone: "" }]) {
    const result = await buildLeadTrackingContact(contact, "v5");
    assert.deepEqual(plain(result.meta_user_data), { em: null, ph: null });
    assert.equal(result.phone_sha256, null);
    assert.equal(result.email_sha256, null);
  }
});

test("full event URLs and UTMs survive the quiz redirect, without contact query parameters", () => {
  const globals = browser();
  globals.window.location.href += "&email=private%40example.com&phone=12025550100";
  const { getLeadAttribution, getLeadTrackingContext } = loadModule("lib/tracking/lead-tracking-context.ts", globals);
  const attribution = getLeadAttribution();
  assert(!attribution.landing_page.includes("email="));
  assert(!attribution.landing_page.includes("phone="));
  globals.window.location.href = "/quiz-new/?temperature=f&requestId=test";
  const context = getLeadTrackingContext(attribution);
  assert.equal(context.page_location, globals.window.location.href);
  assert.equal(context.event_source_url, context.page_location);
  assert.equal(context.page_path, "/quiz-new/");
  assert.equal(context.landing_page, attribution.landing_page);
  assert.equal(context.page_version, "v5");
  assert.equal(context.page_headline, "h0");
  assert.equal(context.utm_source, "meta");
  assert.equal(context.utm_campaign, "blindado");
  assert.equal(context.utm_medium, null);
  const organic = getLeadTrackingContext();
  assert.equal(organic.utm_source, null);
  assert.equal(organic.utm_campaign, null);
  assert(!JSON.stringify(context).includes("other"));
});

test("attribution parsing normalizes UTM keys and rejects invalid storage fields", () => {
  const globals = browser("https://example.com/bldrc/v6/h2/default/f/?UTM_Source=meta&?utm_medium=paid&utm_campaign=hello%20world");
  const { getLeadTrackingContext, readLeadAttribution } = loadModule("lib/tracking/lead-tracking-context.ts", globals);
  const context = getLeadTrackingContext();
  assert.equal(context.utm_source, "meta");
  assert.equal(context.utm_medium, "paid");
  assert.equal(context.utm_campaign, "hello world");
  assert.equal(readLeadAttribution({ landing_page: "javascript:alert(1)", utms: {} }), undefined);
  const attribution = readLeadAttribution({ landing_page: "https://example.com/path?email=private", utms: { email: "private", utm_source: 123, utm_campaign: "bld" }, phone: "private" });
  assert.deepEqual(plain(attribution), { landing_page: "https://example.com/path", utms: { utm_campaign: "bld" } });
});

test("storage scopes contact/attribution by request and preserves legacy records, expiry, and cleanup", () => {
  const globals = browser();
  const storage = loadModule("lib/lead-contact-storage.ts", globals);
  const attribution = { landing_page: globals.window.location.href, utms: { utm_source: "meta" } };
  const legacy = { email: "old@example.com", phone: "+5531999990000" };
  storage.saveLeadContact("old", legacy);
  for (const trackingVersion of ["v5", "v6", "v7", "v8", "v9"]) {
    const value = { ...lead, trackingVersion, attribution };
    assert.equal(storage.saveLeadContact(trackingVersion, value), true);
    assert.deepEqual(plain(storage.readLeadContact(trackingVersion)), value);
  }
  storage.removeLeadContact("v5");
  assert.equal(storage.readLeadContact("v5"), null);
  assert.deepEqual(plain(storage.readLeadContact("old")), legacy);
  assert.equal(storage.readLeadContact("missing"), null);
  globals.window.localStorage.setItem("lead-track:contact:expired", JSON.stringify({ ...lead, expiresAt: Date.now() - 1 }));
  assert.equal(storage.readLeadContact("expired"), null);
  assert.equal(storage.saveLeadContact("", lead), false);
});

test("bootstrap seeds each landing page with empty matching and the full page URL", async () => {
  const pages = [
    ...Array.from({ length: 6 }, (_, index) => ["v5", `h${index}`]),
    ...Array.from({ length: 3 }, (_, index) => ["v6", `h${index + 1}`]),
    ["v7", "h1"],
    ["v8", "h1"],
    ["v9", "h1"],
  ];
  for (const [version, headline] of pages) {
    const globals = browser(`https://example.com/bldrc/${version}/${headline}/default/f/?utm_source=meta`);
    const { buildLeadTrackingBootstrap } = loadModule("lib/tracking/lead-tracking-bootstrap.ts", globals);
    const context = await buildLeadTrackingBootstrap();
    assert.equal(context.tracking_version, version);
    assert.equal(context.tracking_schema, "lead-v1");
    assert.equal(context.email_sha256, null);
    assert.equal(context.phone_sha256, null);
    assert.equal(context.event_id, null);
    assert.equal(context.page_location, globals.window.location.href);
    assert.equal(context.utm_source, "meta");
    assert.equal(context.page_headline, headline);
    assert(!JSON.stringify(context).includes("552025550100"));
  }
});

test("quiz bootstrap reads only its request's stored contact, never legacy matching cookies", async () => {
  const globals = browser("https://example.com/quiz-new/?temperature=f&requestId=one");
  const attribution = { landing_page: "https://example.com/bldrc/v5/h3/default/f/?utm_source=meta", utms: { utm_source: "meta" } };
  const storage = loadModule("lib/lead-contact-storage.ts", globals);
  storage.saveLeadContact("one", { ...lead, trackingVersion: "v5", attribution });
  storage.saveLeadContact("two", { email: "another@example.com", phone: "+5531999990000", trackingVersion: "v6" });
  const { buildLeadTrackingBootstrap } = loadModule("lib/tracking/lead-tracking-bootstrap.ts", globals);
  const context = await buildLeadTrackingBootstrap();
  assert.equal(context.phone_sha256, sha256("12025550100"));
  assert.equal(context.email_sha256, sha256("lead@example.com"));
  assert.equal(context.tracking_version, "v5");
  assert.equal(context.landing_page, attribution.landing_page);
  assert.equal(context.utm_source, "meta");
  globals.window.location.href = "/quiz-new/?requestId=missing";
  const missing = await buildLeadTrackingBootstrap();
  assert.equal(missing.phone_sha256, null);
  assert.equal(missing.email_sha256, null);
});

test("bootstrap leaves unrelated pages alone and supports server rendering", async () => {
  const { buildLeadTrackingBootstrap } = loadModule("lib/tracking/lead-tracking-bootstrap.ts", browser("https://example.com/another/"));
  assert.equal(await buildLeadTrackingBootstrap(), undefined);
  const server = loadModule("lib/tracking/lead-tracking-bootstrap.ts");
  assert.equal(await server.buildLeadTrackingBootstrap(), undefined);
});

test("events wait for GTM, preserve score, and share stable IDs across retries", async () => {
  const globals = browser(undefined, false);
  const { buildLeadTrackingContact, publishLeadTrackingEvent } = loadModule("lib/tracking/lead-meta-tracking.ts", globals);
  const contact = await buildLeadTrackingContact(lead, "v5");
  let done = false;
  const registration = publishLeadTrackingEvent("lead_registered", contact, { requestId: "one" }).then(() => { done = true; });
  await Promise.resolve();
  assert.equal(done, false);
  const first = globals.window.dataLayer[0];
  first.eventCallback();
  first.eventCallback();
  await registration;
  const retry = publishLeadTrackingEvent("lead_registered", contact, { requestId: "one" });
  globals.window.dataLayer[1].eventCallback();
  await retry;
  const score = { answers: { Idade: "36-45" }, totalScore: 170, faixa: "Faixa B" };
  const quiz = publishLeadTrackingEvent("leadscore", contact, { requestId: "one", score });
  globals.window.dataLayer[2].eventCallback();
  await quiz;
  assert.equal(first.event_id, "lead_registered:one");
  assert.equal(globals.window.dataLayer[1].event_id, first.event_id);
  assert.equal(globals.window.dataLayer[2].event_id, "leadscore:one");
  assert.deepEqual(plain(globals.window.dataLayer[2].answers), score.answers);
  assert.equal(globals.window.dataLayer[2].totalScore, 170);
  assert.equal(globals.window.dataLayer[2].faixa, "Faixa B");
  for (const event of globals.window.dataLayer) {
    assert(!Object.hasOwn(event, "email"));
    assert(!Object.hasOwn(event, "phone"));
    assert(!JSON.stringify(event).includes(lead.email));
    assert(!JSON.stringify(event).includes(lead.phone));
    assert.equal(event.phone_sha256, sha256("12025550100"));
  }
});

test("GTM blockers, missing callbacks, and unavailable crypto cannot block navigation", async () => {
  const globals = browser(undefined, false);
  const timers = new Map();
  const { buildLeadTrackingContact, publishLeadTrackingEvent } = loadModule("lib/tracking/lead-meta-tracking.ts", {
    ...globals, crypto: undefined,
    setTimeout(callback, delay) { assert.equal(delay, 1500); const id = timers.size + 1; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); },
  });
  const contact = await buildLeadTrackingContact(lead, "v6");
  const pending = publishLeadTrackingEvent("lead_registered", contact, { requestId: "one" });
  [...timers.values()][0]();
  await pending;
  assert.equal(timers.size, 0);
  globals.window.dataLayer = { push() { throw new Error("blocked"); } };
  await publishLeadTrackingEvent("leadscore", contact, { requestId: "one" });
  assert.equal(timers.size, 0);
  const server = loadModule("lib/tracking/lead-meta-tracking.ts");
  await server.publishLeadTrackingEvent("leadscore", contact, { requestId: "one" });
});

for (const version of ["v5", "v6", "v7"]) {
  test(`${version} publishes one confirmed registration, preserves the API contract and stores quiz attribution`, async () => {
    const globals = browser(`https://example.com/bldrc/${version}/h1/default/f/?utm_source=meta&utm_campaign=bld`);
    const react = hooks();
    const payloads = [];
    let fail = false;
    const Component = loadModule(`app/bldrc/[version]/${version}/index.tsx`, globals, {
      react: react.react,
      "next/navigation": { useParams: () => ({ version, headline: "h1", temperature: "f" }) },
      "./headline": { Headline: [] },
      "./container": { __esModule: true, default: () => null },
      "@/app/modules/lead-capture/hook/use-create-lead-capture": {
        useCreateLeadCapture: () => ({ mutateAsync: async payload => {
          if (fail) throw new Error("API failure");
          payloads.push(payload);
          return { data: { requestId: "one" } };
        } }),
      },
    }).default;
    react.render(Component);
    react.flushEffects();
    const element = react.render(Component);
    const input = { email: lead.email, ddi: "+1", whatsapp: "202-555-0100", normalizedPhone: "+12025550100" };
    await element.props.onSubmit(input);
    assert.equal(payloads[0].telefone, "+12025550100");
    assert.equal(payloads[0].email, lead.email);
    assert.equal(payloads[0].utm_source, "meta");
    assert.equal(payloads[0].metadados.url, `https://example.com/bldrc/${version}/h1/default/f/?utm_source=meta&utm_campaign=bld`);
    assert.equal(globals.window.dataLayer.length, 1);
    assert.equal(globals.window.dataLayer[0].event, "lead_registered");
    assert.equal(globals.window.dataLayer[0].tracking_version, version);
    assert.equal(globals.window.dataLayer[0].phone_sha256, sha256("12025550100"));
    assert.equal(globals.window.location.pathname, "/quiz-new/");
    const storage = loadModule("lib/lead-contact-storage.ts", globals);
    assert.equal(storage.readLeadContact("one").trackingVersion, version);
    assert.equal(storage.readLeadContact("one").attribution.utms.utm_campaign, "bld");
    fail = true;
    await element.props.onSubmit(input);
    assert.equal(globals.window.dataLayer.length, 1, "failed API calls cannot emit another Lead");
    fail = false;
    globals.window.location.href = `/bldrc/${version}/h1/default/f/`;
    const beforeBlockedStorage = globals.window.location.href;
    Object.defineProperty(globals.window, "localStorage", { get() { throw new Error("Storage blocked"); } });
    await element.props.onSubmit(input);
    assert.equal(globals.window.location.href, beforeBlockedStorage, "blocked storage cannot redirect to an unusable quiz");
    assert.equal(globals.window.dataLayer.length, 1);
    assert.match(react.render(Component).props.submitError, /armazenamento/);
  });
}

for (const version of ["v8", "v9"]) {
  for (const slug of ["default", "pt"]) {
    test(`${version}/${slug} publishes hash-only registration only after 202 and waits for GTM before redirecting`, async () => {
      const landingUrl = `https://example.com/bldrc/${version}/h1/${slug}/f/?utm_source=meta&utm_campaign=bld`;
      const globals = browser(landingUrl, false);
      const react = hooks();
      const payloads = [];
      const oroPayloads = [];
      let respond;
      let fail = false;
      const Component = loadModule(`app/bldrc/[version]/${version}/index.tsx`, globals, {
        react: react.react,
        "next/navigation": {
          useParams: () => ({ version, headline: "h1", slug, temperature: "f" }),
          useSearchParams: () => new URLSearchParams(globals.window.location.search),
        },
        "./headline": { Headline: [] },
        "./container": { __esModule: true, default: () => null },
        "@/app/modules/lead-capture/hook/use-create-lead-capture": {
          useCreateLeadCapture: () => ({ mutateAsync: payload => {
            payloads.push(payload);
            if (fail) return Promise.reject(new Error("API failure"));
            return new Promise(resolve => { respond = resolve; });
          } }),
        },
        "@/app/modules/lead-capture/hook/use-captacao-oro-webhook": {
          useCaptacaoOroWebhook: () => ({ mutateAsync: async payload => { oroPayloads.push(payload); } }),
        },
      }).default;
      react.render(Component);
      react.flushEffects();
      const element = react.render(Component);
      const input = { email: lead.email, ddi: "+1", whatsapp: "202-555-0100", normalizedPhone: "+12025550100" };
      assert.equal(globals.window.dataLayer.length, 0, "rendering cannot emit a Lead");

      fail = true;
      await element.props.onSubmit(input);
      fail = false;
      for (const response of [{ status: 200, data: { requestId: "one" } }, { status: 202, data: {} }]) {
        const pending = element.props.onSubmit(input);
        respond(response);
        await pending;
        assert(react.render(Component).props.submitError);
      }
      assert.equal(globals.window.dataLayer.length, 0, "failures and unaccepted responses cannot emit a Lead");
      assert.equal(oroPayloads.length, 0);
      assert.equal(globals.window.location.href, landingUrl);

      const pending = element.props.onSubmit(input);
      assert.equal(globals.window.dataLayer.length, 0, "submission must wait for the API response");
      respond({ status: 202, data: { requestId: "accepted-request" } });
      await waitFor(() => globals.window.dataLayer.length === 1);
      const event = globals.window.dataLayer[0];
      assert.equal(event.event, "lead_registered");
      assert.equal(event.event_id, "lead_registered:accepted-request");
      assert.equal(event.tracking_version, version);
      assert.equal(event.page_version, version);
      assert.equal(event.email_sha256, sha256("lead@example.com"));
      assert.equal(event.phone_sha256, sha256("12025550100"));
      assert.deepEqual(plain(event.meta_user_data), { em: event.email_sha256, ph: event.phone_sha256 });
      assert.equal(event.utm_source, "meta");
      assert.equal(event.landing_page, landingUrl);
      assert(!Object.hasOwn(event, "email"));
      assert(!Object.hasOwn(event, "phone"));
      assert(!Object.hasOwn(event, "telefone"));
      assert(!JSON.stringify(event).includes(lead.email));
      assert(!JSON.stringify(event).includes(input.normalizedPhone));
      assert.equal(globals.window.location.href, landingUrl, "GTM gets a chance to process the event before navigation");
      event.eventCallback();
      await pending;
      assert.equal(globals.window.dataLayer.length, 1);
      assert.equal(globals.window.location.pathname, "/quiz-bld/");
      const query = new URLSearchParams(globals.window.location.search);
      assert.equal(query.get("requestId"), "accepted-request");
      assert.equal(query.get("region"), slug === "pt" ? "pt" : null);
      assert.equal(oroPayloads.length, 1);
      assert.equal(oroPayloads[0].lead.phone, input.normalizedPhone);
      assert.equal(payloads.at(-1).telefone, input.normalizedPhone);
      assert.equal(payloads.at(-1).email, lead.email);
      assert.equal(payloads.at(-1).utm_source, "meta");
      const storage = loadModule("lib/lead-contact-storage.ts", globals);
      const saved = storage.readLeadContact("accepted-request");
      assert.equal(saved.trackingVersion, version);
      assert.equal(saved.attribution.utms.utm_campaign, "bld");
    });
  }
}

test("quiz publishes hash-only leadscore for new and legacy contacts, preserving API payload and score", async () => {
  for (const version of ["v5", "v6", "v7", undefined]) {
    const globals = browser("https://example.com/quiz-new/?temperature=f&requestId=one");
    const storage = loadModule("lib/lead-contact-storage.ts", globals);
    storage.saveLeadContact("one", {
      ...lead, trackingVersion: version,
      attribution: { landing_page: `https://example.com/bldrc/${version || "v5"}/h1/default/f/?utm_source=meta`, utms: { utm_source: "meta" } },
    });
    const react = hooks();
    const payloads = [];
    let fail = true;
    const Quiz = loadModule("app/quiz-new/page.tsx", globals, {
      react: react.react,
      "next/navigation": { useSearchParams: () => new URLSearchParams(globals.window.location.search) },
      "./container": { __esModule: true, default: () => null },
      "@/app/modules/lead-score/hook/use-get-lead-score-questions": {
        useGetLeadScoreQuestions: () => ({
          data: [{ id: "age", key: "age", question: "Idade", inputType: "single", required: true, options: [{ value: "adult", label: "36-45", points: 170, optionId: "option" }] }],
          dataUpdatedAt: 0,
        }),
      },
      "@/app/modules/lead-score/hook/use-create-lead-score-start": {
        useCreateLeadScoreStart: () => ({ mutateAsync: async payload => {
          if (fail) throw new Error("API failure");
          payloads.push(payload);
        } }),
      },
    }).default;
    const Component = Quiz().props.children.type;
    react.render(Component);
    react.flushEffects();
    react.render(Component).props.handleAnswer("adult");
    let element = react.render(Component);
    await element.props.handleNext();
    assert.equal(globals.window.dataLayer.length, 0);
    assert(storage.readLeadContact("one"), "failed submissions keep the contact for retry");
    fail = false;
    element = react.render(Component);
    await element.props.handleNext();
    assert.equal(globals.window.dataLayer.length, 1);
    const event = globals.window.dataLayer[0];
    assert.equal(event.event, "leadscore");
    assert.equal(event.tracking_version, version || "legacy");
    assert.equal(event.phone_sha256, sha256("12025550100"));
    assert.equal(event.email_sha256, sha256("lead@example.com"));
    assert.equal(event.utm_source, "meta");
    assert.equal(event.totalScore, 170);
    assert.equal(event.faixa, "Faixa B");
    assert.deepEqual(plain(event.answers), { Idade: "36-45" });
    assert.equal(payloads[0].raw_payload.gtmData.phone, lead.phone);
    assert.equal(payloads[0].raw_payload.gtmData.email, lead.email);
    assert.equal(storage.readLeadContact("one"), null);
    assert.equal(globals.window.location.href, "https://sendflow.click/i/bld27-traf");
    assert(!Object.hasOwn(event, "phone"));
    assert(!Object.hasOwn(event, "email"));
  }
});

test("GTM setup accepts only hashes from the shared schema and never emits a conversion", async () => {
  const template = readFileSync(path.join(root, "tracking/gtm/lead-matching-setup.html"), "utf8");
  const { buildLeadTrackingContact } = loadModule("lib/tracking/lead-meta-tracking.ts");
  const contact = await buildLeadTrackingContact(lead, "v5");
  function execute(schema, email, phone, pixel = "1420692253182696") {
    const calls = [];
    const source = template.replace(/<\/?script>/g, "")
      .replaceAll("{{DLV - tracking_schema}}", JSON.stringify(schema))
      .replaceAll("{{DLV - email_sha256}}", JSON.stringify(email))
      .replaceAll("{{DLV - phone_sha256}}", JSON.stringify(phone))
      .replaceAll("{{DLV - meta_pixel_id}}", JSON.stringify(pixel));
    runInNewContext(source, {
      window: { fbq: (...args) => calls.push(args) },
      document: { cookie: "FBCep=30110; FBCidade=belo%20horizonte; FBEstado=mg; FBPais=br; _ga=GA1.1.123.456; TrackAbleFBPh=552025550100; TrackAbleEmail=wrong%40example.com" },
    });
    return calls;
  }
  const calls = execute("lead-v1", contact.email_sha256, contact.phone_sha256);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], "init");
  assert.equal(calls[0][1], "1420692253182696");
  assert.deepEqual(plain(calls[0][2]), {
    em: sha256("lead@example.com"), ph: sha256("12025550100"),
    zp: "30110", ct: "belo horizonte", st: "mg", country: "br", external_id: "GA1.1.123.456",
  });
  assert.deepEqual(execute("unknown", contact.email_sha256, contact.phone_sha256), []);
  assert.deepEqual(execute("lead-v1", lead.email, lead.phone), []);
  assert.deepEqual(execute("lead-v1", null, null), []);
  assert.deepEqual(execute("lead-v1", contact.email_sha256, contact.phone_sha256, "invalid"), []);
});

async function waitFor(predicate) {
  const deadline = Date.now() + 2000;
  while (!predicate() && Date.now() < deadline) await new Promise(resolve => setTimeout(resolve, 5));
  assert(predicate(), "async GTM initialization completed");
}

function tagManager(globals, params = {}) {
  const react = hooks();
  const initialized = [];
  const updates = [];
  const Component = loadModule("app/components/GoogleTagManager.tsx", globals, {
    react: react.react,
    "../hooks/useUserIP": { __esModule: true, default: () => null },
    "next/navigation": { useParams: () => params, usePathname: () => globals.window.location.pathname },
    "react-gtm-module": {
      initialize: args => initialized.push(args),
      dataLayer: args => updates.push(args),
    },
  }).default;
  return { ...react, Component, initialized, updates };
}

test("GTM seeds context before loading, cancels stale effects, initializes once and clears context on exit", async () => {
  const globals = browser();
  const manager = tagManager(globals, { temperature: "f" });
  manager.render(manager.Component);
  const [cancel] = manager.flushEffects();
  cancel(); // React StrictMode cancels this mount while hashing is pending.
  manager.render(manager.Component);
  manager.flushEffects();
  await waitFor(() => manager.initialized.length === 1);
  assert.equal(manager.initialized[0].gtmId, "GTM-PT8FKTDN");
  assert.equal(manager.initialized[0].dataLayer.tracking_schema, "lead-v1");
  assert.equal(manager.initialized[0].dataLayer.phone_sha256, null);
  assert.equal(manager.initialized[0].dataLayer.page_location, globals.window.location.href);
  manager.render(manager.Component);
  manager.flushEffects();
  await waitFor(() => manager.updates.length === 1);
  assert.equal(manager.initialized.length, 1);
  globals.window.location.href = "/another/";
  manager.render(manager.Component);
  manager.flushEffects();
  await waitFor(() => manager.updates.length === 2);
  assert.equal(manager.updates[1].dataLayer.tracking_schema, null);
  assert.deepEqual(plain(manager.updates[1].dataLayer.meta_user_data), { em: null, ph: null });
});

test("GTM preserves subdomain/temperature selection, including the quiz query and nominees exclusion", async () => {
  const cases = [
    ["https://example.com/bldrc/v5/h0/default/org/", { temperature: "org" }, "GTM-KDPHP732"],
    ["https://example.com/quiz-new/?temperature=org&requestId=one", {}, "GTM-KDPHP732"],
    ["https://mt.example.com/bldrc/v5/h0/default/f/", { temperature: "f" }, "GTM-K72SR8R4"],
    ["https://gg.example.com/bldrc/v5/h0/default/f/", { temperature: "f" }, "GTM-NNCP73G5"],
    ["https://tt.example.com/quiz-new/?temperature=f&requestId=one", {}, "GTM-WD86PJNQ"],
    ["https://mt.example.com/quiz-new/?temperature=o&requestId=one", {}, "GTM-KDPHP732"],
    ["https://example.com/another/?temperature=org", {}, "GTM-PT8FKTDN"],
  ];
  for (const [url, params, expected] of cases) {
    const manager = tagManager(browser(url), params);
    manager.render(manager.Component);
    manager.flushEffects();
    await waitFor(() => manager.initialized.length === 1);
    assert.equal(manager.initialized[0].gtmId, expected, url);
  }
  const nominees = tagManager(browser(), { temperature: "org", slug: ["nominees"] });
  nominees.render(nominees.Component);
  nominees.flushEffects();
  assert.equal(nominees.initialized.length, 0);
});
