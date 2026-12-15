import type { CompanionProfile } from "../../catalog/types";
import editorial from "../../catalog/editorialProfiles.json";
import { en } from "../../i18n/en";
import type { MessageKey } from "../../i18n/messages";
import { useLanguage } from "../../i18n/LanguageProvider";

export function Ratings({ ratings }: Pick<CompanionProfile, "ratings">) {
  const { t } = useLanguage();
  return <section className="host-ratings"><h2 className="eyebrow">{t("host.Ratings")}</h2>
    {(["sights", "food", "nightlife"] as const).map(key => <div key={key}>
      <span>{t(`companion.${key}`)}</span><i><b style={{width: `${ratings[key] * 10}%`}} /></i><strong>{ratings[key]}</strong>
    </div>)}</section>;
}

export function HostProfile({ profile: p, slug }: { profile?: CompanionProfile; slug: string }) {
  const { t } = useLanguage();
  const label = (name: string) => Object.hasOwn(en, "host." + name) ? t(("host." + name) as MessageKey) : name;
  const groups = p?.sections ?? (p ? {
    Basics: { Age: p.ageRange, "Height / Weight": [p.heightCm && `${p.heightCm} cm`, p.weightKg && `${p.weightKg} kg`].filter(Boolean).join(" / ") },
    "Appearance & Languages": { "Hair / Eyes": [p.hair,p.eyes].filter(Boolean).join(" / "), Figure: p.figure, Languages: p.languages },
    "Dining & Preferences": { Cuisine: p.cuisines, Drinks: p.drinks },
    "Hobbies & Lifestyle": { "Wellness & fitness": p.wellness, "Travel preferences": p.travelPreferences },
  } : editorial[slug as keyof typeof editorial]);
  const displayGroups: Record<string, Record<string, string | number | string[] | undefined>> = { ...groups };
  if (p?.sections && p.languages.length) displayGroups["Appearance & Languages"] = { Languages: p.languages, ...displayGroups["Appearance & Languages"] };
  return <aside className="host-profile"><h2 className="eyebrow">{t("host.Profile")}</h2>
    {Object.entries(displayGroups).map(([group, fields]) => {
      const rows = Object.entries(fields).filter(([,value]) => value != null && String(value).trim());
      return rows.length > 0 && <section key={group}><h3>{label(group)}</h3><dl>
        {rows.map(([key,value]) => <div key={key}><dt>{label(key)}</dt><dd>{Array.isArray(value) ? value.join(", ") : String(value)}</dd></div>)}
      </dl></section>;
    })}</aside>;
}
