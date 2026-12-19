import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { parseLinkedInCSV } from "../src/services/csv.service.js";

import {
  normalizeContacts,
  getContactStatistics,
} from "../src/services/contact.service.js";

import { generateContactsCSV } from "../src/services/export.service.js";

import { OUTPUT_CSV_FIELDS } from "../src/constants/csvFields.js";

const sampleCSV = readFileSync(
  new URL("./fixtures/connections.csv", import.meta.url),
  "utf8",
);

const processCSV = (csvText) => {
  const parsed = parseLinkedInCSV(csvText);

  return normalizeContacts(parsed.contacts);
};

test("Parses and normalizes LinkedIn CSV contacts", () => {
  const contacts = processCSV(sampleCSV);

  assert.equal(contacts.length, 4);

  assert.deepEqual(contacts[0], {
    firstName: "John",
    lastName: "Smith",
    fullName: "John Smith",
    email: "john@example.com",
    company: "Example Tech",
    position: "Software Engineer",
    profileUrl: "https://www.linkedin.com/in/example-john",
    connectedOn: "01 Dec 2026",
    emailStatus: "valid",
  });

  assert.equal(contacts[1].emailStatus, "missing");

  assert.equal(contacts[3].company, "Example, Inc.");
});

test("Generates correct statistics from LinkedIn CSV", () => {
  const contacts = processCSV(sampleCSV);

  const statistics = getContactStatistics(contacts);

  assert.deepEqual(statistics, {
    totalContacts: 4,
    contactsWithValidEmail: 3,
    contactsWithoutEmail: 1,
    contactsWithInvalidEmail: 0,
    duplicateEmails: 0,
    uniqueValidEmails: 3,
  });
});

test("Processes and exports all LinkedIn contacts", () => {
  const contacts = processCSV(sampleCSV);

  const exportedCSV = generateContactsCSV(contacts, "all");

  const result = parseLinkedInCSV(exportedCSV);

  assert.equal(result.totalContacts, 4);

  assert.deepEqual(result.fields, OUTPUT_CSV_FIELDS);

  assert.equal(result.contacts[0]["Email Address"], "john@example.com");

  assert.equal(result.contacts[1]["Email Address"], "");

  assert.equal(result.contacts[3].Company, "Example, Inc.");
});

test("Processes CSV and exports only valid email contacts", () => {
  const contacts = processCSV(sampleCSV);

  const exportedCSV = generateContactsCSV(contacts, "valid");

  const result = parseLinkedInCSV(exportedCSV);

  assert.equal(result.totalContacts, 3);

  assert.deepEqual(
    result.contacts.map((contact) => contact["Email Address"]),
    ["john@example.com", "michael@example.com", "emily@example.com"],
  );
});

test("Processes CSV and exports unique valid emails", () => {
  const csv = [
    "Notes:",
    "",
    "First Name,Last Name,Email Address",
    "John,Smith,john@example.com",
    "James,Davis,JOHN@example.com",
    "Sarah,Wilson,",
    "Michael,Brown,michael@",
    "Emily,Johnson,emily@example.com",
  ].join("\n");

  const contacts = processCSV(csv);

  const statistics = getContactStatistics(contacts);

  assert.equal(statistics.totalContacts, 5);
  assert.equal(statistics.contactsWithValidEmail, 3);
  assert.equal(statistics.duplicateEmails, 1);
  assert.equal(statistics.uniqueValidEmails, 2);

  const exportedCSV = generateContactsCSV(contacts, "unique");

  const result = parseLinkedInCSV(exportedCSV);

  assert.equal(result.totalContacts, 2);

  assert.deepEqual(
    result.contacts.map((contact) => contact["Email Address"]),
    ["john@example.com", "emily@example.com"],
  );
});

test("Handles CSV input with no valid email addresses", () => {
  const csv = [
    "First Name,Last Name,Email Address",
    "John,Smith,",
    "Sarah,Wilson,sarah@",
  ].join("\n");

  const contacts = processCSV(csv);

  const statistics = getContactStatistics(contacts);

  assert.equal(statistics.totalContacts, 2);
  assert.equal(statistics.contactsWithValidEmail, 0);

  const exportedCSV = generateContactsCSV(contacts, "valid");

  assert.equal(exportedCSV.trim(), OUTPUT_CSV_FIELDS.join(","));

  const result = parseLinkedInCSV(exportedCSV);

  assert.equal(result.totalContacts, 0);
});

test("Rejects invalid CSV before contact processing", () => {
  const invalidCSV = ["Name,Age", "John,25"].join("\n");

  assert.throws(() => processCSV(invalidCSV), /required columns not found/);
});

test("Protects exported CSV against formula injection", () => {
  const csv = [
    "First Name,Last Name,Email Address,Company",
    "John,Smith,john@example.com,=1+1",
  ].join("\n");

  const contacts = processCSV(csv);

  assert.equal(contacts[0].company, "=1+1");

  const exportedCSV = generateContactsCSV(contacts);

  const result = parseLinkedInCSV(exportedCSV);

  assert.equal(result.contacts[0].Company, "'=1+1");
});
