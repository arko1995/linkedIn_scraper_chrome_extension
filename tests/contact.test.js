import { test } from "node:test";
import assert from "node:assert/strict";

import {
  getEmailStatus,
  normalizeContact,
  normalizeContacts,
  filterContactsByEmailStatus,
  getUniqueEmailContacts,
  getContactStatistics,
} from "../src/services/contact.service.js";

const sampleContacts = [
  {
    "First Name": " John ",
    "Last Name": " Smith ",
    "Email Address": " john@example.com ",
    Company: " Example Tech ",
    Position: " Software Engineer ",
    URL: "https://www.linkedin.com/in/example-john",
    "Connected On": "01 Dec 2026",
  },
  {
    "First Name": "Sarah",
    "Last Name": "Wilson",
    "Email Address": "",
  },
  {
    "First Name": "Michael",
    "Last Name": "Brown",
    "Email Address": "michael@",
  },
  {
    "First Name": "James",
    "Last Name": "Davis",
    "Email Address": "JOHN@example.com",
  },
  {
    "First Name": "Emily",
    "Last Name": "Johnson",
    "Email Address": "emily@example.com",
  },
];

const normalizedContacts = normalizeContacts(sampleContacts);

test("Classifies valid email correctly", () => {
  assert.equal(getEmailStatus("john@example.com"), "valid");
});

test("Classifies missing email correctly", () => {
  assert.equal(getEmailStatus(""), "missing");
});

test("Classifies invalid email correctly", () => {
  assert.equal(getEmailStatus("john@"), "invalid");
});

test("Handles null, undefined and whitespace-only emails", () => {
  assert.equal(getEmailStatus(null), "missing");
  assert.equal(getEmailStatus(undefined), "missing");
  assert.equal(getEmailStatus("   "), "missing");
});

test("Normalizes a complete contact correctly", () => {
  const result = normalizeContact(sampleContacts[0]);

  assert.deepEqual(result, {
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
});

test("Handles missing contact fields", () => {
  const result = normalizeContact({});

  assert.deepEqual(result, {
    firstName: "",
    lastName: "",
    fullName: "",
    email: "",
    company: "",
    position: "",
    profileUrl: "",
    connectedOn: "",
    emailStatus: "missing",
  });
});

test("Generates full name when last name is missing", () => {
  const result = normalizeContact({
    "First Name": "John",
  });

  assert.equal(result.fullName, "John");
});

test("Does not mutate the original contact", () => {
  const originalContact = {
    "First Name": " John ",
    "Email Address": " john@example.com ",
  };

  const originalCopy = { ...originalContact };

  normalizeContact(originalContact);

  assert.deepEqual(originalContact, originalCopy);
});

test("Normalizes multiple contacts", () => {
  const result = normalizeContacts(sampleContacts);

  assert.equal(result.length, 5);
  assert.equal(result[0].fullName, "John Smith");
  assert.equal(result[1].emailStatus, "missing");
  assert.equal(result[2].emailStatus, "invalid");
});

test("Handles an empty contact array", () => {
  assert.deepEqual(normalizeContacts([]), []);
});

test("Rejects non-array contact input", () => {
  assert.throws(() => normalizeContacts(null), TypeError);

  assert.throws(() => normalizeContacts({}), TypeError);

  assert.throws(() => normalizeContacts("invalid input"), TypeError);
});
test("Returns all contacts by default without mutating the array", () => {
  const result = filterContactsByEmailStatus(normalizedContacts);

  assert.deepEqual(result, normalizedContacts);
  assert.notEqual(result, normalizedContacts);
});

test("Filters contacts with valid emails", () => {
  const result = filterContactsByEmailStatus(normalizedContacts, "valid");

  assert.equal(result.length, 3);

  assert.ok(result.every((contact) => contact.emailStatus === "valid"));
});

test("Filters contacts with missing emails", () => {
  const result = filterContactsByEmailStatus(normalizedContacts, "missing");

  assert.equal(result.length, 1);
  assert.equal(result[0].firstName, "Sarah");
});

test("Filters contacts with invalid emails", () => {
  const result = filterContactsByEmailStatus(normalizedContacts, "invalid");

  assert.equal(result.length, 1);
  assert.equal(result[0].firstName, "Michael");
});

test("Rejects unsupported email status", () => {
  assert.throws(
    () => filterContactsByEmailStatus(normalizedContacts, "unknown"),
    /Invalid email status/,
  );
});

test("Rejects non-array input when filtering", () => {
  assert.throws(() => filterContactsByEmailStatus(null), TypeError);
});
test("Removes duplicate email addresses", () => {
  const result = getUniqueEmailContacts(
    normalizeContacts([
      { "Email Address": "john@example.com" },
      { "Email Address": "john@example.com" },
    ]),
  );

  assert.equal(result.length, 1);
});

test("Performs case-insensitive email deduplication", () => {
  const result = getUniqueEmailContacts(
    normalizeContacts([
      { "Email Address": "john@example.com" },
      { "Email Address": "JOHN@example.com" },
    ]),
  );

  assert.equal(result.length, 1);
});

test("Preserves the first occurrence of a duplicate email", () => {
  const result = getUniqueEmailContacts(normalizedContacts);

  assert.equal(result[0].firstName, "John");
  assert.equal(result[0].email, "john@example.com");
});

test("Excludes missing and invalid email addresses", () => {
  const result = getUniqueEmailContacts(normalizedContacts);

  assert.equal(result.length, 2);

  assert.ok(result.every((contact) => contact.emailStatus === "valid"));
});

test("Does not mutate original contacts during deduplication", () => {
  const originalCopy = normalizedContacts.map((contact) => ({ ...contact }));

  getUniqueEmailContacts(normalizedContacts);

  assert.deepEqual(normalizedContacts, originalCopy);
});
test("Calculates contact statistics correctly", () => {
  const result = getContactStatistics(normalizedContacts);

  assert.deepEqual(result, {
    totalContacts: 5,
    contactsWithValidEmail: 3,
    contactsWithoutEmail: 1,
    contactsWithInvalidEmail: 1,
    duplicateEmails: 1,
    uniqueValidEmails: 2,
  });
});

test("Calculates statistics for an empty contact array", () => {
  const result = getContactStatistics([]);

  assert.deepEqual(result, {
    totalContacts: 0,
    contactsWithValidEmail: 0,
    contactsWithoutEmail: 0,
    contactsWithInvalidEmail: 0,
    duplicateEmails: 0,
    uniqueValidEmails: 0,
  });
});

test("Calculates statistics when no valid emails exist", () => {
  const contacts = normalizeContacts([
    {
      "First Name": "John",
      "Email Address": "",
    },
    {
      "First Name": "Sarah",
      "Email Address": "sarah@",
    },
  ]);

  const result = getContactStatistics(contacts);

  assert.deepEqual(result, {
    totalContacts: 2,
    contactsWithValidEmail: 0,
    contactsWithoutEmail: 1,
    contactsWithInvalidEmail: 1,
    duplicateEmails: 0,
    uniqueValidEmails: 0,
  });
});
