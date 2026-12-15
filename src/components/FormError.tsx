import { ApiError } from "../api/client";
import { useLanguage } from "../i18n/LanguageProvider";
import type { MessageKey } from "../i18n/messages";

const apiErrors: Partial<Record<string, MessageKey>> = {
  INVALID_EMAIL_OR_PASSWORD: "errors.invalidCredentials",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "errors.emailExists",
  INVALID_CREDENTIALS: "errors.invalidCredentials",
  EMAIL_ALREADY_EXISTS: "errors.emailExists",
  EMAIL_SEND_FAILED: "otp.sendFailed",
  OTP_COOLDOWN: "otp.cooldown",
  INVALID_OTP: "otp.invalid",
  OTP_ATTEMPTS: "otp.attempts",
  OTP_EXPIRED: "otp.expired",
  EMAIL_VERIFICATION_REQUIRED: "otp.checkout",
  REQUEST_TIMEOUT: "errors.timeout",
};

export function FormError({ error }: { error: unknown }) {
  const { t } = useLanguage();
  if (!error) return null;
  const key = error instanceof ApiError && Object.hasOwn(apiErrors, error.code) ? apiErrors[error.code] : undefined;
  const message = t(key ?? "errors.requestFailed");
  return <div className="form-error" role="alert">{message}</div>;
}
