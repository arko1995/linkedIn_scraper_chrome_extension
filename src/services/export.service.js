import Papa from "papaparse";

import { OUTPUT_CSV_FIELDS } from "../constants/csvFields.js";

import {
  filterContactsByEmailStatus,
  getUniqueEmailContacts,
} from "./contact.service.js";

const selectContactsForExport = (contacts, mode) => {
  if (!Array.isArray(contacts)) {
    throw new TypeError("Contacts must be an array");
  }

  switch (mode) {
    case "all":
      return [...contacts];

    case "valid":
      return filterContactsByEmailStatus(contacts, "valid");

    case "unique":
      return getUniqueEmailContacts(contacts);

    default:
      throw new Error(`Invalid export mode: ${mode}`);
  }
};

const mapContactToCSVRow = (contact) => {
  return {
    "First Name": contact.firstName ?? "",
    "Last Name": contact.lastName ?? "",
    "Email Address": contact.email ?? "",
    Company: contact.company ?? "",
    Position: contact.position ?? "",
    URL: contact.profileUrl ?? "",
    "Connected On": contact.connectedOn ?? "",
  };
};

export const generateContactsCSV = (contacts, mode = "all") => {
  const selectedContacts = selectContactsForExport(contacts, mode);

  const rows = selectedContacts.map(mapContactToCSVRow);

  return Papa.unparse(
    { fields: OUTPUT_CSV_FIELDS, data: rows },
    {
      header: true,
      delimiter: ",",
      newline: "\r\n",
      escapeFormulae: true,
    },
  );
};
