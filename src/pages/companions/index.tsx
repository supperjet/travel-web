import { resourceUrl } from "../../assets";
import "./index.less";
import { HostIntroduction } from "./HostIntroduction";
import { useLanguage } from "../../i18n/LanguageProvider";
import { useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";

import { Link } from "../../routing/navigation";


import { listAllCompanions } from "../../catalog/api";
import { EmptyState, ErrorState, LoadingState } from "../../components/AsyncState";

function FilterChoice({ name, label, initial, all, options }: {
  name: string; label: string; initial: string; all: string; options: [string, string][];
}) {
  const { t } = useLanguage();
  const [custom, setCustom] = useState(Boolean(initial) && !options.some(([value]) => value === initial));
  return <div className="filter-choice">
    <label>{label}
      <select name={custom ? undefined : name} defaultValue={custom ? "custom" : initial}
        onChange={event => setCustom(event.target.value === "custom")}>
        <option value="">{all}</option>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        <option value="custom">{t("register.other")}</option>
      </select>
    </label>
    {custom && <input aria-label={label} name={name} defaultValue={options.some(([value]) => value === initial) ? "" : initial} />}
  </div>;
}

export function CompanionListPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const language = searchParams.get("language") ?? "";
  const serviceArea = searchParams.get("serviceArea") ?? "";
  const companions = useQuery({
    queryKey: ["companions", { language, serviceArea }],
    queryFn: () => listAllCompanions({ language: language || undefined, serviceArea: serviceArea || undefined }),
  });

  const catalog = useQuery({
    queryKey: ["companions", { language: "", serviceArea: "" }],
    queryFn: () => listAllCompanions(),
    enabled: Boolean(language || serviceArea),
  });
  const directory = companions.data?.data ?? [];
  const all = catalog.data?.data ?? [];
  function options(field: "languages" | "serviceAreas"): [string, string][] {
    const values = new Set(all.flatMap(host => host[field] ?? []));
    return [...values].sort().map(value => [value, value]);
  }
  const languages = options("languages");
  const areas = options("serviceAreas");
  const area = serviceArea || (areas.length === 1 ? areas[0][0] : "");

  const handleFilter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = new URLSearchParams();
    for (const key of ["language", "serviceArea"] as const) {
      const value = String(data.get(key) ?? "").trim();
      if (value) next.set(key, value);
    }
    setSearchParams(next);
  };

  return (
    <div className="catalog-page">
      <HostIntroduction area={area} />
      <section id="hosts" className="catalog-content">
        <form className="catalog-filter" onSubmit={handleFilter}>
          <FilterChoice key={`language-${language}-${languages.length}`} name="language" initial={language} label={t("nav.language")} all={t("filter.allLanguage")}
            options={languages} />
          <FilterChoice key={`area-${serviceArea}-${areas.length}`} name="serviceArea" initial={serviceArea} label={t("companion.serviceArea")} all={t("filter.allArea")}
            options={areas} />
          <button className="button button-accent" type="submit">{t("companions.searchHosts")}</button>
        </form>

        <div className="result-heading"><div><p className="eyebrow">{t("home.localHosts")}</p><h2>{(area || t("filter.allArea")).toLocaleUpperCase()}</h2></div><span>{t("companions.hostCount", { count: directory.length })}</span></div>
        {companions.isLoading && !directory.length && <LoadingState>{t("companions.findingLocalHosts")}</LoadingState>}
        {companions.isError && <ErrorState error={companions.error} retry={() => void companions.refetch()} />}
        {companions.data && directory.length === 0 && <EmptyState action={(language || serviceArea) && <Link className="text-link" to="/companions">{t("companions.clearFilters")}</Link>}>{t("companions.noHostsMatchThisSearch")}</EmptyState>}
        <div className="companion-grid">
          {directory.map((companion) => (
            <Link className="companion-tile" to={`/companions/${encodeURIComponent(companion.id)}`} key={companion.id}>
              {companion.portraitUrl ? <img src={resourceUrl(companion.portraitUrl)} alt={companion.displayName} loading="lazy" decoding="async" /> : <span className="host-monogram" aria-hidden="true">{companion.displayName.split(" ").map(word => word[0]).join("")}</span>}
              <div className="companion-overlay"><p className="card-label">{t("nav.host")}</p><h3>{companion.displayName}</h3><div><span>{t("companions.sightsScore", { score: companion.ratings.sights })}</span><span>{t("companions.foodScore", { score: companion.ratings.food })}</span><span>{t("companions.nightlifeScore", { score: companion.ratings.nightlife })}</span></div></div>
            </Link>
          ))}
        </div>
      </section>
      <section id="about-your-day" className="host-questions">
        <div><p className="eyebrow">{t("hosts.aboutDay")}</p><h2>{t("hotelsDesign.beforeYou")} <em>{t("hotelsDesign.book")}</em></h2><a className="lv-text-link" href="#help">{t("hotelsDesign.allQuestions")} →</a></div>
        <div>{(["hotel", "stay", "full"] as const).map(topic => <article key={topic}><h3>{t(`hosts.${topic}Question`)}</h3><p>{t(`hosts.${topic}Answer`)}</p></article>)}</div>
      </section>
    </div>
  );
}
