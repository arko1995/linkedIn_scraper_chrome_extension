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

export const filterContactsByEmailStatus = (contacts, status = "all") => {
  if (!Array.isArray(contacts)) {
    throw new TypeError("Contacts must be an array");
  }

  if (status === "all") return [...contacts];

  if (!["valid", "missing", "invalid"].includes(status)) {
    throw new Error(`Invalid email status: ${status}`);
  }

  return contacts.filter((contact) => contact.emailStatus === status);
};

export const getUniqueEmailContacts = (contacts) => {
  const validContacts = filterContactsByEmailStatus(contacts, "valid");

  const seenEmails = new Set();

  return validContacts.filter((contact) => {
    const emailKey = contact.email.toLowerCase();

    if (seenEmails.has(emailKey)) return false;

    seenEmails.add(emailKey);
    return true;
  });
};

export const getContactStatistics = (contacts) => {
  const validContacts = filterContactsByEmailStatus(contacts, "valid");

  const missingContacts = filterContactsByEmailStatus(contacts, "missing");

  const invalidContacts = filterContactsByEmailStatus(contacts, "invalid");

  const uniqueEmailContacts = getUniqueEmailContacts(contacts);

  return {
    totalContacts: contacts.length,
    contactsWithValidEmail: validContacts.length,
    contactsWithoutEmail: missingContacts.length,
    contactsWithInvalidEmail: invalidContacts.length,
    duplicateEmails: validContacts.length - uniqueEmailContacts.length,
    uniqueValidEmails: uniqueEmailContacts.length,
  };
};
