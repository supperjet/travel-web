import { Globe2 } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

export function LanguageSelect() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className="language-switch">
      <Globe2 size={16} aria-hidden="true" />
      <select aria-label={t("nav.language")} value={language} onChange={(event) => setLanguage(event.target.value)}>
        <option lang="en" value="en">{t("language.en")}</option>
        <option lang="zh-CN" value="zh-CN">{t("language.zhCN")}</option>
      </select>
    </label>
  );
}
