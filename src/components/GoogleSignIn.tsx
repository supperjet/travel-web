import { useState } from "react";
import { beginGoogleAuth } from "../auth/api";
import { useLanguage } from "../i18n/LanguageProvider";
import "./GoogleSignIn.less";

export function GoogleSignIn({ destination, link = false }: { destination: string; link?: boolean }) {
  const { t } = useLanguage();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(new URLSearchParams(location.search).has("error"));

  async function start() {
    setPending(true);
    setFailed(false);
    try {
      const url = await beginGoogleAuth(destination, link);
      window.location.assign(url);
    } catch {
      setFailed(true);
      setPending(false);
    }
  }
  return <div className="google-auth">
    <button type="button" disabled={pending} onClick={start}>
      <img width="18" height="18" alt="" src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" />
      {t(pending ? "auth.googleOpening" : link ? "auth.linkGoogle" : "auth.google")}
    </button>
    {failed && <p role="alert">{t(link ? "auth.googleLinkError" : "auth.googleError")}</p>}
  </div>;
}
