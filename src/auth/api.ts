import { ApiError, apiRequest } from "../api/client";
import type { AuthIdentity, RegistrationInput } from "./types";

export async function getIdentity(): Promise<AuthIdentity | null> {
  try {
    return await apiRequest<AuthIdentity>("/v1/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}

export async function signIn(email: string, password: string): Promise<void> {
  await apiRequest("/api/auth/sign-in/email", {
    method: "POST",
    body: JSON.stringify({ email, password, rememberMe: true }),
  });
}

export async function signUp(input: RegistrationInput): Promise<void> {
  await apiRequest("/api/auth/sign-up/email", { method: "POST", body: JSON.stringify({ ...input, name: [input.firstName, input.lastName].join(" ") }) });
}

export async function signOut(): Promise<void> {
  await apiRequest("/api/auth/sign-out", {
    method: "POST",
    body: JSON.stringify({}),
  });
}

export async function beginGoogleAuth(destination: string, link = false) {
  const callback = new URL(destination, window.location.origin);
  if (callback.origin !== window.location.origin) throw new Error("Invalid callback origin");
  const errorCallback = new URL(window.location.href);
  errorCallback.searchParams.delete("error");
  const result = await apiRequest<{ url: string }>(link ? "/api/auth/link-social" : "/api/auth/sign-in/social", {
    method: "POST",
    body: JSON.stringify({ provider: "google", callbackURL: callback.href, errorCallbackURL: errorCallback.href, disableRedirect: true }),
  });
  const authorization = new URL(result.url);
  if (authorization.origin !== "https://accounts.google.com") throw new Error("Invalid Google authorization URL");
  return authorization.href;
}

export function sendRegistrationCode(language: string) {
  return apiRequest<{success: boolean}>("/api/auth/registration/send-code", {
    method: "POST", body: JSON.stringify({ language }),
  });
}

export function verifyRegistrationCode(otp: string) {
  return apiRequest<{success: boolean}>("/api/auth/registration/verify-code", {
    method: "POST", body: JSON.stringify({ otp }),
  });
}
