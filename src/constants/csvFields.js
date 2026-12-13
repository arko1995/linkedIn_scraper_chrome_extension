export const LINKEDIN_CSV_FIELDS = Object.freeze({
  FIRST_NAME: "First Name",
  LAST_NAME: "Last Name",
  PROFILE_URL: "URL",
  EMAIL: "Email Address",
  COMPANY: "Company",
  POSITION: "Position",
  CONNECTED_ON: "Connected On",
});

export const REQUIRED_CSV_FIELDS = Object.freeze([
  LINKEDIN_CSV_FIELDS.FIRST_NAME,
  LINKEDIN_CSV_FIELDS.LAST_NAME,
  LINKEDIN_CSV_FIELDS.EMAIL,
]);

export const OUTPUT_CSV_FIELDS = Object.freeze([
  "First Name",
  "Last Name",
  "Email Address",
  "Company",
  "Position",
  "URL",
  "Connected On",
]);
