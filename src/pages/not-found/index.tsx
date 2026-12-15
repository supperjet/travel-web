import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Link } from "../../routing/navigation";

export function NotFoundPage() {
  const { t } = useLanguage();
  return <div className="not-found"><p className="eyebrow">{t("notFound.code")}</p><h1>{t("notFound.heading")}</h1><Link className="button button-dark" to="/">{t("common.backToHome")}</Link></div>;
}
