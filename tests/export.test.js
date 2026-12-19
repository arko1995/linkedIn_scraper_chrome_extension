import { test } from "node:test";
import assert from "node:assert";
import Papa from "papaparse";

import { generateContactsCSV } from "../src/services/export.service.js";
import { normalizeContacts } from "../src/services/contact.service.js";
import { OUTPUT_CSV_FIELDS } from "../src/constants/csvFields.js";

const sampleContacts = normalizeContacts([
  {
    "First Name": "John",
    "Last Name": "Smith",
    "Email Address": "john@example.com",
    Company: "Example Tech",
    Position: "Software Engineer",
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
    Company: "Example, Inc.",
  },
]);

const parseExportCSV = (csv) => {
  const result = Papa.parse(csv, {
    header: true,
    delimiter: ",",
    skipEmptyLines: true,
  });

  assert.deepEqual(result.errors, []);

  return result;
};

test("Generates CSV as a string", () => {
  const result = generateContactsCSV(sampleContacts);

  assert.equal(typeof result, "string");
  assert.ok(result.length > 0);
});

test("Generates CSV with correct column ordering", () => {
  const csv = generateContactsCSV(sampleContacts);
  const result = parseExportCSV(csv);

  assert.deepEqual(result.meta.fields, OUTPUT_CSV_FIELDS);
});

test("Maps normalized contact fields correctly", () => {
  const csv = generateContactsCSV(sampleContacts);
  const result = parseExportCSV(csv);

  assert.deepEqual(result.data[0], {
    "First Name": "John",
    "Last Name": "Smith",
    "Email Address": "john@example.com",
    Company: "Example Tech",
    Position: "Software Engineer",
    URL: "https://www.linkedin.com/in/example-john",
    "Connected On": "01 Dec 2026",
  });
});

test("Exports all contacts in all mode", () => {
  const csv = generateContactsCSV(sampleContacts, "all");
  const result = parseExportCSV(csv);

  assert.equal(result.data.length, 5);
});

test("Exports only valid email contacts in valid mode", () => {
  const csv = generateContactsCSV(sampleContacts, "valid");
  const result = parseExportCSV(csv);

  assert.equal(result.data.length, 3);

  assert.deepEqual(
    result.data.map((contact) => contact["Email Address"]),
    ["john@example.com", "JOHN@example.com", "emily@example.com"],
  );
});

test("Exports only unique valid emails in unique mode", () => {
  const csv = generateContactsCSV(sampleContacts, "unique");
  const result = parseExportCSV(csv);

  assert.equal(result.data.length, 2);

  assert.deepEqual(
    result.data.map((contact) => contact["Email Address"]),
    ["john@example.com", "emily@example.com"],
  );
});
test("Preserves CSV headers for an empty dataset", () => {
  const csv = generateContactsCSV([]);

  assert.equal(csv.trim(), OUTPUT_CSV_FIELDS.join(","));
});

test("Preserves headers when no contacts match the export mode", () => {
  const contacts = normalizeContacts([
    { "Email Address": "" },
    { "Email Address": "invalid@" },
  ]);

  const csv = generateContactsCSV(contacts, "valid");

  assert.equal(csv.trim(), OUTPUT_CSV_FIELDS.join(","));
});
test("Rejects non-array contact input", () => {
  assert.throws(() => generateContactsCSV(null), TypeError);

  assert.throws(() => generateContactsCSV({}), TypeError);

  assert.throws(() => generateContactsCSV("invalid"), TypeError);
});

test("Rejects unsupported export modes", () => {
  assert.throws(
    () => generateContactsCSV(sampleContacts, "unknown"),
    /Invalid export mode/,
  );
});
test("Preserves commas, quotes and line breaks in contact fields", () => {
  const contacts = normalizeContacts([
    {
      "First Name": "John",
      Company: 'Example, "International" Inc.',
      Position: "Engineer\nTeam Lead",
    },
  ]);

  const csv = generateContactsCSV(contacts);
  const result = parseExportCSV(csv);

  assert.equal(result.data[0].Company, 'Example, "International" Inc.');

  assert.equal(result.data[0].Position, "Engineer\nTeam Lead");
});

test("Preserves international characters", () => {
  const contacts = normalizeContacts([
    {
      "First Name": "José",
      "Last Name": "Müller",
      Company: "বাংলাদেশ",
      Position: "ソフトウェアエンジニア",
    },
  ]);

  const csv = generateContactsCSV(contacts);
  const result = parseExportCSV(csv);

  assert.equal(result.data[0]["First Name"], "José");
  assert.equal(result.data[0]["Last Name"], "Müller");
  assert.equal(result.data[0].Company, "বাংলাদেশ");

  assert.equal(result.data[0].Position, "ソフトウェアエンジニア");
});
test("Escapes potentially dangerous spreadsheet formulas", () => {
  const contacts = normalizeContacts([
    {
      "First Name": "=1+1",
      "Last Name": "+123",
      Company: "-123",
      Position: "@SUM(A1)",
    },
  ]);

  const csv = generateContactsCSV(contacts);
  const result = parseExportCSV(csv);

  assert.equal(result.data[0]["First Name"], "'=1+1");
  assert.equal(result.data[0]["Last Name"], "'+123");
  assert.equal(result.data[0].Company, "'-123");
  assert.equal(result.data[0].Position, "'@SUM(A1)");
});
test("Exports missing contact properties as empty strings", () => {
  const contacts = [
    {
      firstName: "John",
      lastName: null,
    },
  ];

  const csv = generateContactsCSV(contacts);
  const result = parseExportCSV(csv);

  assert.deepEqual(result.data[0], {
    "First Name": "John",
    "Last Name": "",
    "Email Address": "",
    Company: "",
    Position: "",
    URL: "",
    "Connected On": "",
  });
});

test("Does not mutate original contacts during export", () => {
  const originalCopy = sampleContacts.map((contact) => ({ ...contact }));

  generateContactsCSV(sampleContacts, "all");
  generateContactsCSV(sampleContacts, "valid");
  generateContactsCSV(sampleContacts, "unique");

  assert.deepEqual(sampleContacts, originalCopy);
});
