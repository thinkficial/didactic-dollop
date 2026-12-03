import test from "node:test";
import assert from "node:assert/strict";
import { buildContactDrafts, validateContact } from "../src/data/contact.js";

const data = { name: " Ada Example ", email: "ada@example.com", phone: "+234 123456789", message: "Engineering & training?\nLearn + build #TEN 🚀" };

test("required fields reject empty and whitespace-only drafts", () => {
  assert.deepEqual(Object.keys(validateContact({ name: " ", email: "", phone: "\n", message: " " })), ["name", "email", "phone", "message"]);
});
test("email validation rejects malformed addresses", () => {
  for (const email of ["ada", "a@", "a b@example.com", "a@@example.com"]) {
    assert.ok(validateContact({ ...data, email }).email);
  }
  assert.deepEqual(validateContact(data), {});
});
test("length limits apply even to programmatically supplied drafts", () => {
  assert.ok(validateContact({ ...data, message: "a".repeat(2001) }).message);
  assert.ok(validateContact({ ...data, name: "a".repeat(121) }).name);
});
test("email drafts retain the approved destination, subject, and complete Unicode body", () => {
  const url = new URL(buildContactDrafts(data).email);
  assert.equal(url.pathname, "thinkficialengineeringnetwork@gmail.com");
  assert.equal(url.searchParams.get("subject"), "TEN Website Enquiry");
  assert.ok(url.searchParams.get("body").includes("Name: Ada Example\n"));
  assert.ok(url.searchParams.get("body").endsWith(data.message));
});
test("WhatsApp drafts use the approved number and preserve special characters", () => {
  const drafts = buildContactDrafts(data);
  const url = new URL(drafts.whatsapp);
  assert.equal(url.origin + url.pathname, "https://wa.me/2349082965308");
  assert.equal(url.searchParams.get("text"), new URL(drafts.email).searchParams.get("body"));
  assert.equal(data.name, " Ada Example ");
});
