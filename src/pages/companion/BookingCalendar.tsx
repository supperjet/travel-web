import { useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

function dateKey(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function BookingCalendar({ value, min, max, busyDates = [], onChange }: { value: string; min: string; max: string; busyDates?: string[]; onChange: (value: string) => void }) {
  const { t, language } = useLanguage();
  const [month, setMonth] = useState(() => new Date(value.slice(0, 7) + "-01T12:00:00"));
  const year = month.getFullYear();
  const index = month.getMonth();
  const previous = new Date(year, index - 1, 1, 12);
  const next = new Date(year, index + 1, 1, 12);
  const days = new Date(year, index + 1, 0).getDate();
  const format = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString(language, options);
  return <div className="booking-calendar" role="group" aria-label={t("common.date")}>
    <div className="calendar-head">
      <button type="button" aria-label={t("companion.previousMonth")} disabled={dateKey(previous).slice(0,7) < min.slice(0,7)} onClick={() => setMonth(previous)}>←</button>
      <strong aria-live="polite">{format(month, { month: "long", year: "numeric" })}</strong>
      <button type="button" aria-label={t("companion.nextMonth")} disabled={dateKey(next) > max} onClick={() => setMonth(next)}>→</button>
    </div>
    <div className="calendar-days">
      {Array.from({ length: 7 }, (_, day) => <span key={day}>{format(new Date(2024, 0, day + 7), { weekday: "narrow" })}</span>)}
      {Array.from({ length: days }, (_, day) => {
        const date = new Date(year, index, day + 1, 12);
        const key = dateKey(date);
        return <button key={key} type="button" style={day === 0 ? { gridColumnStart: month.getDay() + 1 } : undefined}
          aria-label={format(date, { dateStyle: "full" }) + (busyDates.includes(key) ? " · " + t("host.Partially occupied") : "")} aria-pressed={value === key} disabled={key < min || key > max}
          onClick={() => onChange(key)}>{day + 1}{busyDates.includes(key) && <i className="busy-dot" />}</button>;
      })}
    </div>
    <small>{t("host.calendarHint")}</small>
  </div>;
}
