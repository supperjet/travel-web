import { useLanguage } from "../i18n/LanguageProvider";

export function PageLoading() {
  const { t } = useLanguage();
  return <div className="page-loading" role="status"><span aria-hidden="true" />{t("common.openingPage")}</div>;
}

