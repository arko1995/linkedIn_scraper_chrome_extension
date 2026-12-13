import Papa from "papaparse";

import { REQUIRED_CSV_FIELDS } from "../constants/csvFields.js";

const findHeaderIndex = (lines) => {
  return lines.findIndex((line) => {
    const { data, errors } = Papa.parse(line, { delimiter: "," });

    if (errors.length > 0) {
      return false;
    }

    const fields = (data[0] || []).map((field) => field.trim());

    return REQUIRED_CSV_FIELDS.every((field) => fields.includes(field));
  });
};

const cleanCSV = (csvText) => {
  const lines = csvText.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);

  const headerIndex = findHeaderIndex(lines);

  if (headerIndex === -1) {
    throw new Error("Invalid LinkedIn CSV: required columns not found.");
  }

  return lines.slice(headerIndex).join("\n");
};

/**
 * Parse raw LinkedIn CSV content into JavaScript objects.
 */

export const parseLinkedInCSV = (csvText) => {
  if (typeof csvText !== "string" || !csvText.trim()) {
    throw new Error("CSV content is empty or invalid.");
  }

  const cleanedCSV = cleanCSV(csvText);

  const result = Papa.parse(cleanedCSV, {
    header: true,
    delimiter: ",",
    skipEmptyLines: "greedy",
    dynamicTyping: false,
    transformHeader: (header) => header.trim(),
    transform: (value) => value.trim(),
  });

  if (result.errors.length > 0) {
    throw new Error(`CSV parsing failed: ${result.errors[0].message}`);
  }

  return {
    contacts: result.data,
    fields: result.meta.fields,
    totalContacts: result.data.length,
  };
};
