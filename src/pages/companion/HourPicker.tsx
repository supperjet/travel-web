import type { CompanionAvailability, CompanionDetail } from "../../catalog/types";
import { formatHour, formatMoney } from "../../catalog/format";
import { useLanguage } from "../../i18n/LanguageProvider";

const minimumHours = 4;
export const bands = {
  STANDARD: ["companion.standard", "10:00–18:00"],
  EVENING: ["companion.evening", "18:00–21:00"],
  LATE_NIGHT: ["companion.lateNight", "21:00–02:00"],
} as const;
type Slot = CompanionAvailability["slots"][number];

export function continuousHours(slots: Slot[], start: number) {
  const result: Slot[] = [];
  for (const slot of slots.slice(start, start + 16)) {
    if (slot.status !== "AVAILABLE" || (result.length && result.at(-1)!.endsAt !== slot.startsAt)) break;
    result.push(slot);
  }
  return result;
}

export function HourPicker({ availability, day, selected, onSelect }: {
  availability: CompanionAvailability; day: CompanionDetail["serviceDay"]; selected: Slot[]; onSelect: (ids: string[]) => void;
}) {
  const { language, t } = useLanguage();
  const { slots, timezone, currency } = availability;
  const time = (iso: string) => formatHour(iso, timezone, language);
  const start = selected[0]?.id ?? "";
  const ranges = new Map(slots.map((slot, index) => [slot.id, continuousHours(slots, index)]));
  const options = slots.filter(slot => ranges.get(slot.id)!.length >= minimumHours);
  const durations = ranges.get(start) ?? [];
  const choose = (id: string, hours: number) => onSelect((ranges.get(id) ?? []).slice(0, hours).map(slot => slot.id));
  const firstHour = Number(day.startsAt.slice(0,2));
  const count = (Number(day.endsAt.slice(0,2)) - firstHour + 24) % 24 || 24;
  const clock = (i: number) => String((firstHour + i) % 24).padStart(2, "0") + ":00";
  return <div className="hour-picker">
    <header><strong>{new Date(availability.serviceDate + "T12:00:00").toLocaleDateString(language,{dateStyle:"full"})}</strong>
      <small>{t("host.Service day")} · {day.startsAt.slice(0,5)} → {day.endsAt.slice(0,5)}</small></header>
    <div className="hour-strip">{Array.from({length:count}, (_,i) => {
      const slot = slots.find(hour => time(hour.startsAt) === clock(i));
      const active = selected.some(hour => hour.id === slot?.id);
      return <button type="button" key={i} title={clock(i)} aria-label={clock(i)} aria-pressed={active}
        data-first={active && slot === selected[0]} data-last={active && slot === selected.at(-1)}
        data-band={slot?.rateBand} data-status={active ? "selected" : slot?.status ?? "OCCUPIED"} disabled={!slot || !options.includes(slot)}
        onClick={() => slot && choose(slot.id, minimumHours)} />;
    })}</div>
    <div className="hour-ticks">{Array.from({length:count+1},(_,i) => (i % 2 === 0 || i === count) && <span key={i}>{clock(i)}</span>)}</div>
    <div className="hour-fields"><label>{t("host.Start time")}<select value={start} onChange={e => choose(e.target.value, minimumHours)}>
      {!start && <option value="">{t("host.Choose a start time")}</option>}{options.map(slot => <option key={slot.id} value={slot.id}>{time(slot.startsAt)}</option>)}</select></label>
      <label>{t("host.Duration · min 4h")}<select disabled={!start} value={selected.length || ""} onChange={e => choose(start,Number(e.target.value))}>
        {!start && <option value="">—</option>}{durations.slice(minimumHours-1).map((slot,i) => <option key={slot.id} value={i+minimumHours}>{t("orders.hours",{count:i+minimumHours})}</option>)}</select></label></div>
    {!options.length && <p>{t("host.No four consecutive hours available.")}</p>}
    <p>{t("host.End time")}: <strong>{selected.length ? time(selected.at(-1)!.endsAt) + (time(selected.at(-1)!.endsAt) < day.startsAt.slice(0,5) ? " · " + t("host.nextDay") : "") : "—"}</strong></p>
    <section><h3 className="eyebrow">{t("host.Fee breakdown")}</h3>
      {Object.entries(bands).map(([band,[label]]) => {
        const hours = selected.filter(slot => slot.rateBand === band);
        return hours.length > 0 && <div key={band}><span>{time(hours[0].startsAt)}–{time(hours.at(-1)!.endsAt)}</span><span>{t(label)} · {(hours[0].rateMultiplierBps / 10000).toLocaleString(language, { minimumFractionDigits: 1, maximumFractionDigits: 4 })}×</span><span>{t("orders.hours",{count:hours.length})} × {formatMoney(hours[0].hourlyPriceAmount,currency,language)}</span><strong>{formatMoney(hours.reduce((v,h)=>v+BigInt(h.hourlyPriceAmount),0n).toString(),currency,language)}</strong></div>;
      })}
    </section>
  </div>;
}
