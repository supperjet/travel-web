import { en } from "./en";
import { zhCN } from "./zh-CN";

export const defaultLanguage = "en";
export const languages = ["en", "zh-CN"] as const;

export type Language = (typeof languages)[number];
export type MessageKey = keyof typeof en;
type MessageValues = Record<string, string | number>;
export type Translate = (key: MessageKey, values?: MessageValues) => string;

const messages = { en, "zh-CN": zhCN } satisfies Record<Language, Record<MessageKey, string>>;

export function isMessageKey(key: string | undefined): key is MessageKey {
  return key !== undefined && Object.prototype.hasOwnProperty.call(en, key);
}

export function translate(language: Language, key: MessageKey, values?: MessageValues) {
  const template = messages[language][key];
  return values ? template.replace(/\{(\w+)\}/g, (placeholder, name: string) => String(values[name] ?? placeholder)) : template;
}
