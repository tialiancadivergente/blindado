import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

// Compile the actual browser helpers without adding a test runner or emitting files.
async function loadTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const { buildV6TrackingContact, publishV6TrackingEvent, V6_META_PIXEL_ID } =
  await loadTypeScript("../lib/tracking/v6-lead-tracking.ts");
const { saveLeadContact, readLeadContact, removeLeadContact } =
  await loadTypeScript("../lib/lead-contact-storage.ts");
const { PHONE_DDI_OPTIONS } = await loadTypeScript("../lib/config/phone-ddi-options.ts");
const sha256 = (value) => createHash("sha256").update(value).digest("hex");

test("Meta hashes preserve the international number and normalize the email", async () => {
  const contact = await buildV6TrackingContact({
    email: "  Lead@Example.COM  ", phone: "+1 202-555-0160",
  });
  assert.equal(contact.phone_sha256, sha256("12025550160"));
  assert.notEqual(contact.phone_sha256, sha256("552025550160"));
  assert.equal(contact.email_sha256, sha256("lead@example.com"));
  assert.deepEqual(contact.meta_user_data, { em: contact.email_sha256, ph: contact.phone_sha256 });
  assert.equal(contact.meta_pixel_id, "1420692253182696");
  assert.equal(V6_META_PIXEL_ID, contact.meta_pixel_id);
});

test("Brazil keeps its DDI once and every configured DDI survives hashing", async () => {
  const brazil = await buildV6TrackingContact({ email: "", phone: "+55 (31) 99999-0000" });
  assert.equal(brazil.phone_sha256, sha256("5531999990000"));
  assert.equal(PHONE_DDI_OPTIONS.length, 16);
  for (const { value: ddi } of PHONE_DDI_OPTIONS) {
    const contact = await buildV6TrackingContact({ email: "", phone: `${ddi} 202-555-0160` });
    assert.equal(contact.phone_sha256, sha256(`${ddi.slice(1)}2025550160`), ddi);
  }
});

test("missing contacts and unavailable Web Crypto never fall back to raw data", async () => {
  const empty = await buildV6TrackingContact({ email: "  ", phone: "" });
  assert.deepEqual(empty.meta_user_data, { em: null, ph: null });
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  try {
    Object.defineProperty(globalThis, "crypto", { configurable: true, value: undefined });
    const result = await buildV6TrackingContact({ email: "lead@example.com", phone: "+12025550160" });
    assert.deepEqual(result.meta_user_data, { em: null, ph: null });
    assert.equal(result.email_sha256, null);
    assert.equal(result.phone_sha256, null);
  } finally {
    Object.defineProperty(globalThis, "crypto", descriptor);
  }
});

test("registration and quiz publish only hashes, preserve score, and wait for GTM", async () => {
  const previousWindow = globalThis.window;
  const events = [];
  globalThis.window = { dataLayer: { push: (event) => events.push(event) } };
  try {
    const contact = await buildV6TrackingContact({ email: "lead@example.com", phone: "+12025550160" });
    let completed = false;
    const registration = publishV6TrackingEvent("lead_registered_v6", contact).then(() => { completed = true; });
    await Promise.resolve();
    assert.equal(completed, false);
    events[0].eventCallback();
    await registration;

    const score = { answers: { Idade: "36-45" }, totalScore: 170, faixa: "Faixa B" };
    const quiz = publishV6TrackingEvent("leadscore", contact, score);
    events[1].eventCallback();
    events[1].eventCallback(); // Multiple GTM containers may call the callback.
    await quiz;
    for (const event of events) {
      assert.equal(event.tracking_version, "v6");
      assert.equal(Object.hasOwn(event, "email"), false);
      assert.equal(Object.hasOwn(event, "phone"), false);
      assert.equal(JSON.stringify(event).includes("lead@example.com"), false);
      assert.equal(JSON.stringify(event).includes("+12025550160"), false);
      assert.equal(event.phone_sha256, sha256("12025550160"));
    }
    assert.deepEqual(events[1].answers, score.answers);
    assert.equal(events[1].totalScore, score.totalScore);
    assert.equal(events[1].faixa, score.faixa);
  } finally {
    globalThis.window = previousWindow;
  }
});

test("GTM blockers, absent callbacks, and server rendering cannot block navigation", async () => {
  const previousWindow = globalThis.window;
  const contact = await buildV6TrackingContact({ email: "", phone: "" });
  try {
    delete globalThis.window;
    await publishV6TrackingEvent("leadscore", contact);
    globalThis.window = { dataLayer: { push() { throw new Error("blocked"); } } };
    await publishV6TrackingEvent("leadscore", contact);
    globalThis.window = {};
    await publishV6TrackingEvent("leadscore", contact);
    assert.equal(globalThis.window.dataLayer.length, 1);
  } finally {
    globalThis.window = previousWindow;
  }
});

test("contact storage scopes V6 tracking and preserves legacy contacts and cleanup", () => {
  const previousWindow = globalThis.window;
  const values = new Map();
  const localStorage = {
    get length() { return values.size; },
    key(index) { return [...values.keys()][index] ?? null; },
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, value); },
    removeItem(key) { values.delete(key); },
  };
  globalThis.window = { localStorage };
  try {
    const legacy = { email: "old@example.com", phone: "+5531999990000" };
    const v6 = { email: "new@example.com", phone: "+12025550160", trackingVersion: "v6" };
    assert.equal(saveLeadContact("legacy", legacy), true);
    assert.equal(saveLeadContact("v6", v6), true);
    assert.deepEqual(readLeadContact("legacy"), legacy);
    assert.deepEqual(readLeadContact("v6"), v6);
    assert.equal(removeLeadContact("v6"), true);
    assert.equal(readLeadContact("v6"), null);
    assert.deepEqual(readLeadContact("legacy"), legacy);
    localStorage.setItem("lead-track:contact:expired", JSON.stringify({ ...v6, expiresAt: Date.now() - 1 }));
    assert.equal(readLeadContact("expired"), null);
  } finally {
    globalThis.window = previousWindow;
  }
});

test("GTM matching setup accepts only V6 hashes, keeps identifiers, and emits no event", async () => {
  const template = await readFile(new URL("../tracking/gtm/v6-matching-setup.html", import.meta.url), "utf8");
  const contact = await buildV6TrackingContact({ email: "lead@example.com", phone: "+12025550160" });
  function execute(version, emailHash, phoneHash) {
    const calls = [];
    const source = template.replace(/<\/?script>/g, "")
      .replaceAll("{{DLV - tracking_version}}", JSON.stringify(version))
      .replaceAll("{{DLV - email_sha256}}", JSON.stringify(emailHash))
      .replaceAll("{{DLV - phone_sha256}}", JSON.stringify(phoneHash));
    runInNewContext(source, {
      window: { fbq: (...args) => calls.push(args) },
      document: { cookie: "FBCep=30110; FBCidade=belo%20horizonte; FBEstado=mg; FBPais=br; _ga=GA1.1.123.456; TrackAbleFBPh=552025550160; TrackAbleEmail=wrong%40example.com" },
    });
    return calls;
  }
  const calls = execute("v6", contact.email_sha256, contact.phone_sha256);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], "init");
  assert.equal(calls[0][1], V6_META_PIXEL_ID);
  assert.deepEqual(JSON.parse(JSON.stringify(calls[0][2])), {
    em: sha256("lead@example.com"), ph: sha256("12025550160"),
    zp: "30110", ct: "belo horizonte", st: "mg", country: "br", external_id: "GA1.1.123.456",
  });
  assert.equal(JSON.stringify(calls).includes("wrong@example.com"), false);
  assert.deepEqual(execute("v5", contact.email_sha256, contact.phone_sha256), []);
  assert.deepEqual(execute("v6", "lead@example.com", "+12025550160"), []);
  assert.deepEqual(execute("v6", null, null), []);
});
