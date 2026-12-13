import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { parseLinkedInCSV } from "../src/services/csv.service.js";

const sampleCSV = readFileSync(
  new URL("./fixtures/connections.csv", import.meta.url),
  "utf8",
);

test("Parses LinkedIn CSV successfully", () => {
  const result = parseLinkedInCSV(sampleCSV);

  assert.equal(result.totalContacts, 4);
});

test("Extracts email addresses correctly", () => {
  const result = parseLinkedInCSV(sampleCSV);

  assert.equal(result.contacts[0]["Email Address"], "john@example.com");
});

test("Preserves missing email addresses", () => {
  const result = parseLinkedInCSV(sampleCSV);

  assert.equal(result.contacts[1]["Email Address"], "");
});

test("Handles quoted fields containing commas", () => {
  const result = parseLinkedInCSV(sampleCSV);

  assert.equal(result.contacts[3]["Company"], "Example, Inc.");
});

test("Rejects empty CSV", () => {
  assert.throws(() => parseLinkedInCSV(""), /CSV content is empty or invalid/);
});

test("Rejects invalid CSV headers", () => {
  assert.throws(
    () => parseLinkedInCSV("Name,Age\nJohn,25"),
    /required columns not found/,
  );
});

test("Handles UTF-8 BOM", () => {
  const result = parseLinkedInCSV("\uFEFF" + sampleCSV);

  assert.equal(result.totalContacts, 4);
});

test("Rejects malformed CSV rows", () => {
  assert.throws(
    () => parseLinkedInCSV("First Name,Last Name,Email Address\nJohn,Smith"),
    /CSV parsing failed/,
  );
});
