/**
 * shortcut: Figma specifies four OTP boxes (frame 227:16535) while the backend
 * (auth/route.py) issues a 6-digit OTP. Figma is the visual source of truth, so the
 * input renders this many boxes. Raise to 6 if the design is updated.
 */
export const OTP_LENGTH = 4;

export const RESEND_SECONDS = 60;

export type Errors = Record<string, string>;

export function validateLogin(values: {
  identifier: string;
  password: string;
}): Errors {
  const errors: Errors = {};
  if (!values.identifier.trim()) errors.identifier = "Enter your phone no/email address.";
  if (!values.password) errors.password = "Enter your password.";
  return errors;
}

export function validateSignUp(values: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}): Errors {
  const errors: Errors = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!values.email.trim()) errors.email = "Enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!values.phone.trim()) errors.phone = "Enter your phone number.";
  if (!values.password) errors.password = "Enter your password.";
  else if (values.password.length < 8)
    errors.password = "Password must be at least 8 characters.";
  if (!values.confirmPassword) errors.confirmPassword = "Enter your password.";
  else if (values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match.";
  return errors;
}

export function validateBusinessInfo(values: {
  businessName: string;
  cacNumber: string;
  storeType: string;
  storeAddress: string;
  files: Record<string, File | null>;
}): Errors {
  const errors: Errors = {};
  if (!values.businessName.trim()) errors.businessName = "Enter your business name.";
  if (!values.cacNumber.trim()) errors.cacNumber = "Enter your cac number.";
  if (!values.storeType) errors.storeType = "Choose your store type.";
  if (!values.storeAddress.trim()) errors.storeAddress = "Enter your address.";
  for (const [key, file] of Object.entries(values.files)) {
    if (!file) errors[key] = "This file is required.";
  }
  return errors;
}

export function validateEmail(value: string): Errors {
  const errors: Errors = {};
  if (!value.trim()) errors.email = "Enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
    errors.email = "Enter a valid email address.";
  return errors;
}

export function validateNewPassword(values: {
  password: string;
  confirmPassword: string;
}): Errors {
  const errors: Errors = {};
  if (!values.password) errors.password = "Enter your password.";
  else if (values.password.length < 8)
    errors.password = "Password must be at least 8 characters.";
  if (!values.confirmPassword) errors.confirmPassword = "Enter your password.";
  else if (values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match.";
  return errors;
}

export function validateOtp(code: string): Errors {
  const errors: Errors = {};
  if (code.length < OTP_LENGTH) errors.otp = "Enter the full verification code.";
  return errors;
}

export function firstError(errors: Errors): string | null {
  const keys = Object.keys(errors);
  return keys.length ? (errors[keys[0]] ?? null) : null;
}
