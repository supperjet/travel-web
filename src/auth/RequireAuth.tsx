import { Outlet, useLocation } from "react-router-dom";

import { LoadingState } from "../components/AsyncState";
import { useLanguage } from "../i18n/LanguageProvider";
import { loginPath, Redirect } from "../routing/navigation";
import { useAuth } from "./AuthProvider";

export function RequireAuth() {
  const { identity, isLoading } = useAuth();
  const { pathname, search, hash } = useLocation();
  const { t } = useLanguage();

  if (isLoading) return <LoadingState>{t("common.checkingYourSession")}</LoadingState>;
  if (!identity) return <Redirect to={loginPath(pathname + search + hash)} />;
  return <Outlet />;
}
