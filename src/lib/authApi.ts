import { api, errorMessage } from "./api";

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface CreateUserPayload {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone: string;
  address: string;
}

const TOKEN_KEY = "gomall.merchant.token";
const REFRESH_KEY = "gomall.merchant.refresh";

export function saveTokens(tokens: TokenResponse) {
  localStorage.setItem(TOKEN_KEY, tokens.access_token);
  localStorage.setItem(REFRESH_KEY, tokens.refresh_token);
}

export function accessToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

async function post<T>(path: string, body: unknown, fallback: string): Promise<T> {
  try {
    const { data } = await api.post<T>(path, body);
    return data;
  } catch (err) {
    throw new Error(errorMessage(err, fallback));
  }
}

export function login(body: { email: string; password: string }) {
  return post<TokenResponse>("/auth/login", body, "Unable to log in.");
}

export function createUser(body: CreateUserPayload) {
  return post<{ action?: string; message?: string }>(
    "/auth/create_user",
    body,
    "Unable to create your account.",
  );
}

export function verifyUser(body: { email: string; otp: string }) {
  return post<TokenResponse>("/auth/verify_user", body, "Invalid verification code.");
}

/** Password-reset OTP: regenerates and stores a new code for the email. */
export function requestPasswordResetOtp(body: { email: string }) {
  return post<{ message?: string }>(
    "/auth/forgot-password",
    body,
    "Unable to send the code.",
  );
}

/** Signup OTP resend — only valid while the user row is still pending. */
export function resendSignupOtp(body: { email: string }) {
  return post<{ message?: string; resends_remaining?: number }>(
    "/auth/resend-otp",
    body,
    "Unable to resend the code.",
  );
}

export function resetPassword(body: { email: string; otp: string; new_password: string }) {
  return post<{ message?: string }>(
    "/auth/reset-password",
    body,
    "Unable to reset your password.",
  );
}

/**
 * Creates the merchant application after the account is verified.
 * Requires the JWT issued by /auth/verify_user.
 */
export async function applyMerchant(body: { store_name: string; contact: string }) {
  const token = accessToken();
  try {
    const { data } = await api.post("/merchants/apply", body, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return data;
  } catch (err) {
    throw new Error(errorMessage(err, "Unable to submit your merchant application."));
  }
}
