import { test } from "node:test";
import assert from "node:assert";

import { normalizeEmail, isValidEmail } from "../src/utils/emailValidator.js";

test("Accepts valid email", () => {
  assert.equal(isValidEmail("john@example.com"), true);
});

test("Removes surrounding whitespaces", () => {
  assert.equal(
    normalizeEmail("         john@example.com        "),
    "john@example.com",
  );
});

test("Rejects missing domain", () => {
  assert.equal(isValidEmail("john@"), false);
});

test("Rejects missing at symbol", () => {
  assert.equal(isValidEmail("john.example.com"), false);
});

test("Rejects empty email", () => {
  assert.equal(isValidEmail(""), false);
});

test("Handles null values", () => {
  assert.equal(isValidEmail(null), false);
});

test("Handles undefined values", () => {
  assert.equal(isValidEmail(undefined), false);
});

test("Accepts email aliases", () => {
  assert.equal(isValidEmail("john+work@example.com"), true);
});
