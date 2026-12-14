import type { RefreshTokenInput, RegistrationInput } from "../types/auth";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

export function isRegistrationInput(value: unknown): value is RegistrationInput {
  return (
    isRecord(value) &&
    isEmail(value.email) &&
    typeof value.password === "string" &&
    value.password.length >= 8
  );
}

export function isLoginInput(value: unknown): value is RegistrationInput {
  return (
    isRecord(value) &&
    isEmail(value.email) &&
    typeof value.password === "string" &&
    value.password.length > 0
  );
}

export function isRefreshTokenInput(value: unknown): value is RefreshTokenInput {
  return (
    isRecord(value) &&
    typeof value.refreshToken === "string" &&
    value.refreshToken.length > 0
  );
}
