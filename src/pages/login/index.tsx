import "../../styles/auth.less";
import "./index.less";
import { GoogleSignIn } from "../../components/GoogleSignIn";
import { useLanguage } from "../../i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";

import { afterLogin, Link, Redirect } from "../../routing/navigation";
import { z } from "zod";

import { useAuth } from "../../auth/AuthProvider";
import { FormError } from "../../components/FormError";
import { Button } from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";

const loginSchema = z.object({
  email: z.string().trim().email("validation.enterAValidEmailAddress"),
  password: z.string().min(8, "validation.useAtLeast8Characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { t, validationMessage } = useLanguage();
  const { identity, login } = useAuth();
  const [error, setError] = useState<unknown>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();
  const destination = afterLogin(location.search);
  const form = useForm<LoginValues>({
    mode: "onChange",
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  if (identity) return <Redirect to={destination} />;

  const handleSubmit = form.handleSubmit(async (values) => {
    setError(null);
    setIsSubmitting(true);
    try {
      await login(values.email, values.password);
    } catch (cause) {
      setError(cause);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="auth-layout login-layout">
      <section className="auth-aside">
        <p className="eyebrow">{t("auth.entrance")}</p>
        <h1>{t("login.welcome")} <em>{t("login.back")}</em></h1>
        <p>{t("login.intro")}</p>
      </section>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <h2>{t("nav.signIn")}</h2>
          <p className="form-intro">{t("login.emailHint")}</p>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormError error={error} />
            <TextField label={t("contact.email")} type="email" placeholder="you@example.com" autoComplete="email" error={validationMessage(form.formState.errors.email?.message)} {...form.register("email")} />
            <TextField label={t("contact.password")} type="password" placeholder="••••••••" autoComplete="current-password" error={validationMessage(form.formState.errors.password?.message)} {...form.register("password")} />
            <Button block type="submit" disabled={isSubmitting || !form.formState.isValid}>
              {t(isSubmitting ? "login.signingIn" : "nav.signIn")}
            </Button>
          </form>
          <GoogleSignIn destination={destination} />
          <p className="form-switch">{t("login.newToLu")} <Link to={`/register${location.search}`}>{t("register.createAnAccount")}</Link></p>
        </div>
      </section>
    </div>
  );
}
