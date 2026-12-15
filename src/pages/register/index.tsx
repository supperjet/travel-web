import "../../styles/auth.less";
import "./index.less";
import { VerifyEmail } from "./VerifyEmail";
import { useLanguage } from "../../i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";

import { afterLogin, Link, Redirect } from "../../routing/navigation";
import { z } from "zod";

import { useAuth } from "../../auth/AuthProvider";
import type { RegistrationInput } from "../../auth/types";
import { FormError } from "../../components/FormError";
import { Button } from "../../components/ui/Button";
import { SelectField, TextField } from "../../components/ui/FormField";

const imApps = ["WHATSAPP", "WECHAT", "TELEGRAM", "LINE", "MESSENGER"] as const;
const referralSources = [
  "SEARCH_ENGINE",
  "INSTAGRAM",
  "FRIEND_OR_COLLEAGUE",
  "HOTEL_CONCIERGE",
  "PRESS",
  "OTHER",
] as const;
const registerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "validation.enterYourFirstName")
    .max(80, "validation.tooLong"),
  lastName: z
    .string()
    .trim()
    .min(1, "validation.enterYourLastName")
    .max(80, "validation.tooLong"),
  email: z.string().trim().email("validation.enterAValidEmailAddress"),
  password: z
    .string()
    .min(8, "validation.useAtLeast8Characters")
    .max(128, "validation.tooLong"),
  confirmPassword: z.string().min(1, "register.confirmPassword"),
  imApp: z
    .union([z.enum(imApps), z.literal("")])
    .refine((value) => value !== "", "auth.chooseApp"),
  imId: z
    .string()
    .trim()
    .min(1, "validation.enterAValidContactId")
    .max(200, "validation.tooLong"),
  referralSource: z.union([z.enum(referralSources), z.literal("")]),
  communicationsConsent: z
    .boolean()
    .refine(Boolean, "validation.agreeToReceiveEssentialUpdates"),
  termsAccepted: z
    .boolean()
    .refine(Boolean, "validation.acceptTheTermsAndPrivacyPolicy"),
}).refine(values => values.password === values.confirmPassword, {
  path: ["confirmPassword"],
  message: "validation.passwordsMustMatch",
});

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { t, validationMessage } = useLanguage();
  const { identity, register } = useAuth();
  const [error, setError] = useState<unknown>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { search } = useLocation();
  const destination = afterLogin(search);
  const form = useForm<z.input<typeof registerSchema>, unknown, RegisterValues>(
    {
      mode: "onChange",
      resolver: zodResolver(registerSchema),
      defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        imApp: "",
        imId: "",
        referralSource: "",
        communicationsConsent: false,
        termsAccepted: false,
      },
    },
  );

  if (identity?.user.emailVerified) return <Redirect to={destination} />;

  const handleSubmit = form.handleSubmit(async (values) => {
    setError(null);
    setIsSubmitting(true);
    const input: RegistrationInput = {
      email: values.email,
      password: values.password,
      firstName: values.firstName,
      lastName: values.lastName,
      imApp: values.imApp,
      imId: values.imId,
      communicationsConsent: true,
      termsAccepted: true,
      ...(values.referralSource
        ? { referralSource: values.referralSource }
        : {}),
    };
    try {
      await register(input);
    } catch (cause) {
      setError(cause);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="auth-layout register-layout">
      <section className="auth-aside">
        <p className="eyebrow">{t("auth.entrance")}</p>
        <h1>
          {t("auth.join")} <em>{t("brand.name")}.</em>
        </h1>
        <p>{t("register.intro")}</p>
      </section>
      <section className="auth-panel">
        {identity ? <VerifyEmail key={identity.user.id} user={identity.user} /> : <div className="auth-form-wrap register-form-wrap">
          <h2>{t("register.createAnAccount")}</h2>
          <p className="form-intro">{t("register.contactHint")}</p>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormError error={error} />
            <div className="field-row">
              <TextField
                label={t("register.firstName")}
                placeholder={t("register.firstName")}
                autoComplete="given-name"
                error={validationMessage(
                  form.formState.errors.firstName?.message,
                )}
                {...form.register("firstName")}
              />
              <TextField
                label={t("register.lastName")}
                placeholder={t("register.lastName")}
                autoComplete="family-name"
                error={validationMessage(
                  form.formState.errors.lastName?.message,
                )}
                {...form.register("lastName")}
              />
            </div>
            <TextField
              label={t("contact.email")}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              error={validationMessage(form.formState.errors.email?.message)}
              {...form.register("email")}
            />
            <TextField
              label={t("contact.password")}
              type="password"
              autoComplete="new-password"
              placeholder={t("validation.useAtLeast8Characters")}
              error={validationMessage(form.formState.errors.password?.message)}
              {...form.register("password", { deps: "confirmPassword" })}
            />
            <TextField
              label={t("register.confirmPassword")}
              placeholder={t("register.reenterPassword")}
              type="password"
              autoComplete="new-password"
              error={validationMessage(form.formState.errors.confirmPassword?.message)}
              {...form.register("confirmPassword")}
            />
            <div className="field-row">
              <SelectField
                label={t("register.preferredContactMethod")}
                error={validationMessage(form.formState.errors.imApp?.message)}
                {...form.register("imApp")}
              >
                <option value="" disabled>
                  {t("auth.chooseApp")}
                </option>
                <option value="WHATSAPP">{t("contact.whatsapp")}</option>
                <option value="WECHAT">{t("contact.wechat")}</option>
                <option value="TELEGRAM">{t("contact.telegram")}</option>
                <option value="LINE">{t("contact.line")}</option>
                <option value="MESSENGER">{t("contact.messenger")}</option>
              </SelectField>
              <TextField
                label={t("account.contactId")}
                placeholder={t("register.phoneNumberOrUsername")}
                error={validationMessage(form.formState.errors.imId?.message)}
                {...form.register("imId")}
              />
            </div>
            <SelectField
              label={t("register.howDidYouHearAboutUs")}
              {...form.register("referralSource")}
            >
              <option value="">{t("auth.chooseSource")}</option>
              <option value="SEARCH_ENGINE">
                {t("register.searchEngine")}
              </option>
              <option value="INSTAGRAM">{t("contact.instagram")}</option>
              <option value="FRIEND_OR_COLLEAGUE">
                {t("register.friendOrColleague")}
              </option>
              <option value="HOTEL_CONCIERGE">
                {t("register.hotelConcierge")}
              </option>
              <option value="PRESS">{t("register.press")}</option>
              <option value="OTHER">{t("register.other")}</option>
            </SelectField>
            <label className="check-label">
              <input
                type="checkbox"
                {...form.register("communicationsConsent")}
              />
              <span>
                {t("register.communicationsConsent")}
                {form.formState.errors.communicationsConsent && (
                  <small role="alert">
                    {validationMessage(
                      form.formState.errors.communicationsConsent.message,
                    )}
                  </small>
                )}
              </span>
            </label>
            <label className="check-label">
              <input type="checkbox" {...form.register("termsAccepted")} />
              <span>
                {t("register.termsConsent")}
                {form.formState.errors.termsAccepted && (
                  <small role="alert">
                    {validationMessage(
                      form.formState.errors.termsAccepted.message,
                    )}
                  </small>
                )}
              </span>
            </label>
            <Button
              block
              type="submit"
              disabled={isSubmitting || !form.formState.isValid}
            >
              {t(isSubmitting ? "cart.creating" : "auth.continue")}
            </Button>
          </form>
          <p className="form-switch">
            {t("register.alreadyHaveAnAccount")}{" "}
            <Link to={`/login${search}`}>{t("nav.signIn")}</Link>
          </p>
        </div>}
      </section>
    </div>
  );
}
