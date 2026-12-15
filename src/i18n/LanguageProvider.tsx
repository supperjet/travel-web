import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { defaultLanguage, isMessageKey, languages, translate, type Language, type Translate } from "./messages";

const storageKey = "localloop.language";

function supportedLanguage(value: string | null): Language {
  return languages.find((language) => language === value) ?? defaultLanguage;
}

function readLanguage() {
  try { return supportedLanguage(localStorage.getItem(storageKey)); }
  catch { return defaultLanguage; }
}

interface LanguageContextValue {
  language: Language;
  setLanguage(value: string): void;
  t: Translate;
  validationMessage(message?: string): string | undefined;
}

function languageValue(language: Language, setLanguage: LanguageContextValue["setLanguage"]): LanguageContextValue {
  const t: Translate = (key, values) => translate(language, key, values);
  return {
    language,
    setLanguage,
    t,
    validationMessage: (message) => message ? t(isMessageKey(message) ? message : "validation.invalid") : undefined,
  };
}

const LanguageContext = createContext(languageValue(defaultLanguage, () => {}));

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(readLanguage);
  const value = useMemo(() => languageValue(language, (next) => setLanguage(supportedLanguage(next))), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem(storageKey, language); } catch { /* Keep the language active on this page. */ }
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
