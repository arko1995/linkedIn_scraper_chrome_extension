import { LINKEDIN_CSV_FIELDS } from "../constants/csvFields.js";

import { normalizeEmail, isValidEmail } from "../utils/emailValidator.js";

const normalizeString = (value) => {
  if (typeof value !== "string") return "";

  return value.trim();
};

export const getEmailStatus = (email) => {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) return "missing";

  return isValidEmail(normalizedEmail) ? "valid" : "invalid";
};

export const normalizeContact = (contact) => {
  const firstName = normalizeString(contact[LINKEDIN_CSV_FIELDS.FIRST_NAME]);
  const lastName = normalizeString(contact[LINKEDIN_CSV_FIELDS.LAST_NAME]);
  const email = normalizeEmail(contact[LINKEDIN_CSV_FIELDS.EMAIL]);

  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`.trim(),
    email,
    company: normalizeString(contact[LINKEDIN_CSV_FIELDS.COMPANY]),
    position: normalizeString(contact[LINKEDIN_CSV_FIELDS.POSITION]),
    profileUrl: normalizeString(contact[LINKEDIN_CSV_FIELDS.PROFILE_URL]),
    connectedOn: normalizeString(contact[LINKEDIN_CSV_FIELDS.CONNECTED_ON]),
    emailStatus: getEmailStatus(email),
  };
};

export const normalizeContacts = (contacts) => {
  if (!Array.isArray(contacts)) {
    throw new TypeError("Contacts must be an array");
  }

  return contacts.map(normalizeContact);
};
