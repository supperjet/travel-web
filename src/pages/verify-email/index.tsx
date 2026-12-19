import "../../styles/auth.less";
import "./index.less";
import { LoaderCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { afterLogin, Redirect } from "../../routing/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "../../api/client";
import { useAuth } from "../../auth/AuthProvider";
import { sendRegistrationCode, verifyRegistrationCode } from "../../auth/api";
import type { AuthIdentity } from "../../auth/types";
import { FormError } from "../../components/FormError";
import { Button } from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";
import { useLanguage } from "../../i18n/LanguageProvider";

function VerifyEmail({ user }: Pick<AuthIdentity, "user">) {
  const { t, language } = useLanguage();
  const { refreshIdentity } = useAuth();
  const key = "travel.email-code." + user.id;
  const [until, setUntil] = useState(() => {
    try {
      return Number(sessionStorage.getItem(key)) || 0;
    } catch {
      return 0;
    }
  });
  const [now, setNow] = useState(Date.now);
  const remaining = Math.max(0, Math.ceil((until - now) / 1000));
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState<"sending" | "checking" | null>(null);
  const [error, setError] = useState<unknown>(null);
  const initialSend = useRef(false);

  const startCooldown = useCallback(() => {
    const time = Date.now();
    setNow(time);
    setUntil(time + 60_000);
    try {
      sessionStorage.setItem(key, String(time + 60_000));
    } catch {
      /* Server enforces the cooldown. */
    }
  }, [key]);

  const send = useCallback(async () => {
    setBusy("sending");
    setError(null);
    try {
      await sendRegistrationCode(language);
      setOtp("");
      startCooldown();
    } catch (cause) {
      setError(cause);
      if (cause instanceof ApiError && cause.code === "OTP_COOLDOWN") startCooldown();
    } finally {
      setBusy(null);
    }
  }, [language, startCooldown]);

  useEffect(() => {
    if (initialSend.current) return;
    initialSend.current = true;
    if (!until) void send();
  }, [send, until]);
  useEffect(() => {
    if (!remaining) return;
    const timer = window.setTimeout(() => setNow(Date.now()), 1000);
    return () => window.clearTimeout(timer);
  }, [remaining]);

  return (
    <div className="auth-form-wrap register-form-wrap">
      <h2>{t("otp.title")}</h2>
      <p className="form-intro">
        {t("otp.instructions", { email: user.email })}
      </p>
      <form
        className="auth-form"
        onSubmit={async (event) => {
          event.preventDefault();
          if (busy || !/^\d{6}$/.test(otp)) return;
          setBusy("checking");
          setError(null);
          try {
            await verifyRegistrationCode(otp);
            try {
              sessionStorage.removeItem(key);
            } catch {
              /* Optional browser storage. */
            }
            await refreshIdentity();
          } catch (cause) {
            setError(cause);
          } finally {
            setBusy(null);
          }
        }}
      >
        <div className="opt-wrap">
          <TextField
            name="otp"
            label={t("otp.label")}
            placeholder={t("otp.placeholder")}
            readOnly={busy === "checking"}
            value={otp}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
          />
          <button
            className="verify-btn"
            type="button"
            disabled={Boolean(busy) || remaining > 0}
            onClick={() => void send()}
          >
            {busy === "sending"
              ? t("otp.sending")
              : remaining
                ? t("otp.remaining", { seconds: remaining })
                : t("otp.resend")}
          </button>
        </div>
        <FormError error={error} />
        <Button
          block
          type="submit"
          aria-busy={busy === "checking"}
          disabled={Boolean(busy) || otp.length !== 6}
        >
          {busy === "checking" && <LoaderCircle className="motion-safe:animate-spin" size={18} aria-hidden="true" />}
          <span aria-live="polite">{t(busy === "checking" ? "otp.checking" : "otp.verify")}</span>
        </Button>

      </form>
    </div>
  );
}

export function VerifyEmailPage() {
  const { identity } = useAuth();
  const { search } = useLocation();
  const { t } = useLanguage();
  if (!identity) return null;
  if (identity.user.emailVerified) return <Redirect to={afterLogin(search)} />;
  return <div className="auth-layout verify-layout">
    <section className="auth-aside"><p className="eyebrow">{t("auth.entrance")}</p><h1>{t("otp.title")}</h1></section>
    <section className="auth-panel"><VerifyEmail key={identity.user.id} user={identity.user} /></section>
  </div>;
}
