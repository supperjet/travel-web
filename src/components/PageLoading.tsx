import { useEffect } from "react";
import { useLanguage } from "../i18n/LanguageProvider";

export function PageLoading() {
  const { t } = useLanguage();
  return <div className="page-loading" role="status"><span aria-hidden="true" />{t("common.openingPage")}</div>;
}

// Keep native document links and browser history while the next HTML is loading.
export function NavigationProgress() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const reset = () => { clearTimeout(timer); delete document.documentElement.dataset.navigating; };
    const start = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement) || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
      if (anchor.origin !== location.origin || (anchor.pathname === location.pathname && anchor.search === location.search)) return;
      reset();
      timer = setTimeout(() => { document.documentElement.dataset.navigating = "true"; }, 140);
    };
    window.addEventListener("click", start);
    window.addEventListener("pageshow", reset);
    window.addEventListener("pagehide", reset);
    return () => { reset(); window.removeEventListener("click", start); window.removeEventListener("pageshow", reset); window.removeEventListener("pagehide", reset); };
  }, []);
  return null;
}
