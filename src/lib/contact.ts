// Validation shared by the contact and newsletter forms and their API routes.

export const SUBJECTS = ["Reader", "Media & Press", "Book Clubs & Events", "Rights & Permissions", "Other"] as const;

export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return value.length <= 254 && EMAIL.test(value);
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.length > 120) errors.name = "Please shorten your name to 120 characters.";
  if (!isEmail(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!(SUBJECTS as readonly string[]).includes(values.subject)) errors.subject = "Please choose a subject.";
  if (values.message.trim().length < 10) errors.message = "Please write a little more (at least 10 characters).";
  else if (values.message.length > 5000) errors.message = "Please shorten your message to 5,000 characters.";
  return errors;
}
