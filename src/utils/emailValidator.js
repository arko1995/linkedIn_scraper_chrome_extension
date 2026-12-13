const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const normalizeEmail = (email) => {
  if (typeof email !== "string") return "";
  return email.trim();
};

export const isValidEmail = (email) => {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) return false;

  return EMAIL_REGEX.test(normalizedEmail);
};
