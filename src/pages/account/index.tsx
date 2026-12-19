import "./index.less";
import { Check } from "lucide-react";
import { useAuth } from "../../auth/AuthProvider";
import type { ImApp } from "../../auth/types";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Link, verifyEmailPath } from "../../routing/navigation";

const contactLabels = {
  EMAIL: "contact.email",
  WECHAT: "contact.wechat",
  WHATSAPP: "contact.whatsapp",
  TELEGRAM: "contact.telegram",
  LINE: "contact.line",
  MESSENGER: "contact.messenger",
} as const satisfies Record<ImApp, string>;

export function AccountPage() {
  const { identity } = useAuth();
  const { t } = useLanguage();
  if (!identity) return null;
  const { user } = identity;
  const { firstName, imApp, imId } = user.profile;

  return (
    <div className="account-page">
      <header className="account-heading">
        <p className="eyebrow">{t("nav.account")}</p>
        <h1>{t("account.greeting", { name: firstName || user.name })}</h1>
        <p>{t("account.profileAndContactDetails")}</p>
      </header>
      <section className="account-profile">
        <h2>{t("account.profile")}</h2>
        <div className="account-person">
          <span className="account-initial" aria-hidden="true">{Array.from(firstName || user.name)[0]}</span>
          <div>
            <strong>{user.name}</strong>
            <p>{user.email}</p>
          </div>
          {user.emailVerified ? (
            <span className="account-verified"><Check size={14} aria-hidden="true" />{t("account.verified")}</span>
          ) : (
            <Link to={verifyEmailPath("/account")}>{t("otp.verify")}</Link>
          )}
        </div>
      </section>
      <section>
        <h2>{t("account.contact")}</h2>
        <dl>
          <div><dt>{t("account.contactMethod")}</dt><dd>{t(contactLabels[imApp])}</dd></div>
          <div><dt>{t("account.contactId")}</dt><dd>{imId || (imApp === "EMAIL" ? user.email : "—")}</dd></div>
        </dl>
      </section>
    </div>
  );
}
