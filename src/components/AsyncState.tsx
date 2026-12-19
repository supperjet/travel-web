import { AlertTriangle, Inbox, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";

import { ApiError } from "../api/client";
import { useLanguage } from "../i18n/LanguageProvider";

export function LoadingState({ children }: { children?: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="loading-state" role="status">
      <span className="loading-state-label">
        <span className="loading-state-track" aria-hidden="true" />
        {children ?? t("common.loading")}
      </span>
    </div>
  );
}

export function ErrorState({
  error,
  retry,
}: {
  error: unknown;
  retry?: () => void;
}) {
  const { language, t } = useLanguage();
  const message =
    language === "zh-CN" && error instanceof ApiError
      ? error.message
      : t("common.pleaseTryAgainInAMoment");
  return (
    <div className="catalog-state error-state" role="alert">
      <AlertTriangle className="state-icon" aria-hidden="true" />
      <strong>{t("errors.loadFailed")}</strong>
      <span>{message}</span>
      {retry && (
        <button
          className="button button-ghost button-small"
          type="button"
          onClick={retry}
        >
          <RotateCcw size={15} />
          {t("common.reload")}
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="catalog-state">
      <Inbox className="state-icon" aria-hidden="true" />
      <strong>{children}</strong>
      {action}
    </div>
  );
}
