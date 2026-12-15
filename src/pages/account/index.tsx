import "./index.less";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "../../api/client";
import { GoogleSignIn } from "../../components/GoogleSignIn";
import { useAuth } from "../../auth/AuthProvider";
import { useLanguage } from "../../i18n/LanguageProvider";

export function AccountPage() {
  const { identity } = useAuth();
  const { t } = useLanguage();
  const accounts = useQuery({
    queryKey: ["account", identity?.user.id, "login-methods"],
    queryFn: () => apiRequest<Array<{ providerId: string }>>("/api/auth/list-accounts"),
    enabled: Boolean(identity),
  });
  if (!identity) return null;
  const { user, roles } = identity;

  return (
    <div className="account-page">
      <header className="account-heading">
        <p className="eyebrow">{t("nav.account")}</p>
        <h1>{t("account.greeting", { name: user.profile.firstName })}</h1>
        <p>{t("account.profileAndContactDetails")}</p>
      </header>
      <div className="account-grid">
        <article className="profile-card">
          <p className="card-label">{t("account.profile")}</p>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <span className="status-pill">{t("account.signedIn")}</span>
        </article>
        <article className="detail-card">
          <p className="card-label">{t("account.contact")}</p>
          <dl><div><dt>{t("account.contactMethod")}</dt><dd>{user.profile.imApp}</dd></div><div><dt>{t("account.contactId")}</dt><dd>{user.profile.imId}</dd></div></dl>
        </article>
        <article className="detail-card">
          <p className="card-label">{t("account.access")}</p>
          <dl><div><dt>{t("account.role")}</dt><dd>{roles.join(" · ")}</dd></div><div><dt>{t("account.terms")}</dt><dd>{t(user.profile.termsAccepted ? "account.accepted" : "account.notAccepted")}</dd></div></dl>
          {accounts.data?.some(account => account.providerId === "google") ? <p>{t("auth.googleConnected")}</p> : <GoogleSignIn destination="/account" link />}
        </article>
      </div>
    </div>
  );
}
