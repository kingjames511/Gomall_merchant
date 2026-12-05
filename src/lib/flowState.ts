/**
 * Auth screens hand state to each other without a global store:
 *  - Sign Up (step 1) -> Business Information -> Create New Password share a pending user.
 *  - Check your Email passes the target email + OTP into Create New Password.
 * sessionStorage keeps a refresh from losing a half-filled signup.
 */

const SIGNUP_KEY = "gomall.merchant.signup";
const RESET_KEY = "gomall.merchant.reset";
const RETURN_KEY = "gomall.merchant.returnTo";

export interface SignupDraft {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  businessName?: string;
  cacNumber?: string;
  storeType?: string;
  storeAddress?: string;
}

export interface ResetDraft {
  email: string;
  otp: string;
  mode: "reset" | "signup";
  /** Carried by signup so the merchant application can be filed after verify. */
  businessName?: string;
  contact?: string;
}

function read<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — flow still works within the session via component state */
  }
}

export function loadSignup(): SignupDraft | null {
  return read<SignupDraft>(SIGNUP_KEY);
}

export function saveSignup(draft: SignupDraft) {
  write(SIGNUP_KEY, draft);
}

export function clearSignup() {
  try {
    sessionStorage.removeItem(SIGNUP_KEY);
  } catch {
    /* ignore */
  }
}

export function loadReset(): ResetDraft | null {
  return read<ResetDraft>(RESET_KEY);
}

export function saveReset(draft: ResetDraft) {
  write(RESET_KEY, draft);
}

export function clearReset() {
  try {
    sessionStorage.removeItem(RESET_KEY);
  } catch {
    /* ignore */
  }
}

export function saveReturnTo(path: string) {
  write(RETURN_KEY, path);
}

export function loadReturnTo(): string | null {
  return read<string>(RETURN_KEY);
}
