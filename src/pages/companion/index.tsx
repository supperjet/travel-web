import "./index.less";
import { toast } from "sonner";
import { BookingCalendar } from "./BookingCalendar";
import { ProfileSpread } from "./ProfileSpread";
import { editorialHosts } from "../../catalog/featuredHosts";
import { useLanguage } from "../../i18n/LanguageProvider";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { Link } from "../../routing/navigation";

import { useBookingDraft } from "../../booking/BookingDraftProvider";
import { getCompanion, getCompanionAvailability, listAllCompanions } from "../../catalog/api";
import { formatHour, formatMoney, isoDateAfter } from "../../catalog/format";
import { ErrorState, LoadingState } from "../../components/AsyncState";
import { Ratings, HostProfile } from "./HostProfile";
import { HourPicker, bands, continuousHours } from "./HourPicker";
import { apiRequest } from "../../api/client";
import { createPortal } from "react-dom";
import { flyToCart } from "./cartFlight";

function ReservationBar({ children }: { children: ReactNode }) {
  return createPortal(
    <div className="selection-bar">
      <div className="reservation-content">{children}</div>
    </div>,
    document.body,
  );
}

export function CompanionDetailPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const [search] = useSearchParams();
  const routeId = params.companionId ?? search.get("id") ?? "";
  const featured = editorialHosts.find(host => host.slug === routeId);
  const directory = useQuery({
    queryKey: ["companions", { language: "", serviceArea: "" }],
    queryFn: () => listAllCompanions(),
    enabled: Boolean(featured),
  });
  const companionId = featured ? directory.data?.data.find(host => host.slug === featured.slug || host.displayName === featured.name)?.id ?? "" : routeId;
  const { addItem } = useBookingDraft();
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState(isoDateAfter(2));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [added, setAdded] = useState(false);
  const [reserved, setReserved] = useState(false);
  const thumb = useRef<HTMLDivElement>(null);
  const reservationTrigger = useRef<HTMLButtonElement>(null);
  const confirmReservation = useRef<HTMLButtonElement>(null);
  const cartLink = useRef<HTMLAnchorElement>(null);
  const returnToReservation = useRef(false);
  const companion = useQuery({
    queryKey: ["companion", companionId],
    queryFn: () => getCompanion(companionId),
    enabled: Boolean(companionId),
  });

  useEffect(() => {
    if (!serviceId && companion.data?.services[0])
      setServiceId(companion.data.services[0].id);
  }, [companion.data, serviceId]);

  const availability = useQuery({
    queryKey: ["companion", companionId, "availability", serviceId, date],
    queryFn: () => getCompanionAvailability(companionId, serviceId, date),
    enabled: Boolean(companionId && serviceId && date),
    refetchInterval: 30_000,
  });

  useEffect(() => {
    if (selectedIds.length || !availability.data) return;
    const slots = availability.data.slots;
    const start = slots.findIndex((_, index) => continuousHours(slots, index).length >= 4);
    if (start >= 0) setSelectedIds(slots.slice(start,start+4).map(slot => slot.id));
  }, [availability.data, selectedIds.length]);

  const selectedSlots = useMemo(
    () => {
      const slots = availability.data?.slots.filter(slot => selectedIds.includes(slot.id) && slot.status !== "OCCUPIED") ?? [];
      return slots.length === selectedIds.length ? slots : [];
    },
    [availability.data, selectedIds],
  );
  const estimatedAmount = selectedSlots
    .reduce((total, slot) => total + BigInt(slot.hourlyPriceAmount), 0n)
    .toString();

  useEffect(() => {
    if (added) cartLink.current?.focus({ preventScroll: true });
    else if (reserved) confirmReservation.current?.focus({ preventScroll: true });
    else if (returnToReservation.current) reservationTrigger.current?.focus({ preventScroll: true });
    returnToReservation.current = false;
  }, [added, reserved]);

  const rates = useQuery({ queryKey: ["companion-rates"], queryFn: () => apiRequest<Record<keyof typeof bands, number>>("/v1/companion-rates") });
  const startTime = companion.data?.serviceDay.startsAt.slice(0, 5) ?? "10:00";
  const endTime = companion.data?.serviceDay.endsAt.slice(0, 5) ?? "02:00";
  const availabilityIntro = (
    <div className="availability-head">
      <h2 className="eyebrow">{t("host.Choose a day")}</h2>
      <p>
        {t("host.pickerIntro")}<span>{startTime} → {endTime}
          {endTime <= startTime && t("host.overnight")}
        </span>{t("host.pickerInstructions")}
      </p>
      <div className="rate-legend">
        {Object.entries(bands).map(([band, [label, hours]]) => {
          const multiplier = availability.data?.slots.find(slot => slot.rateBand === band)?.rateMultiplierBps
            ?? rates.data?.[band as keyof typeof bands];
          return <span key={band}>
            {t(band === "STANDARD" ? "host.dayRateLabel" : label)} {hours}
            {multiplier != null && <> · <strong>{(multiplier / 10000).toLocaleString(language, {
              minimumFractionDigits: 1, maximumFractionDigits: 4,
            })}×</strong></>}
          </span>;
        })}
      </div>
    </div>
  );
  const calendar = <BookingCalendar busyDates={availability.data?.busyDates} value={date} min={isoDateAfter(1)} max={isoDateAfter(companion.data?.bookingWindowDays ?? 30)}
    onChange={next => { setDate(next); setSelectedIds([]); setAdded(false); setReserved(false); }} />;
  if (featured && !companion.data) {
    return <div className="detail-page companion-detail-page">
      <ProfileSpread name={featured.name} editorial={featured} />
      <div className="companion-booking-layout"><section className="availability-section">
      <Ratings ratings={featured.ratings} />{availabilityIntro}{calendar}
      {directory.isError || companion.isError
        ? <ErrorState error={directory.error || companion.error} retry={() => void (directory.isError ? directory.refetch() : companion.refetch())} />
        : directory.isLoading || companion.isLoading ? <LoadingState>{t("companion.checkingAvailability")}</LoadingState>
        : <div className="catalog-state"><p>{t("companion.unlistedHours")}</p><Link to="/companions#hosts">{t("companion.allHosts")}</Link></div>}
      </section><HostProfile slug={featured.slug} /></div>
    </div>;
  }
  if (companion.isLoading)
    return <LoadingState>{t("companion.loadingTheHostProfile")}</LoadingState>;
  if (companion.isError || !companion.data)
    return (
      <ErrorState
        error={companion.error}
        retry={() => void companion.refetch()}
      />
    );

  const service = companion.data.services.find((item) => item.id === serviceId);
  const addSelection = () => {
    if (!service || !availability.data || selectedSlots.length === 0) return;
    const startsAt = selectedSlots[0].startsAt;
    const endsAt = selectedSlots.at(-1)!.endsAt;
    const result = addItem({
      key: `companion:${service.id}:${startsAt}:${endsAt}`,
      companionId: companion.data.id,
      type: "COMPANION",
      companionName: companion.data.displayName,
      serviceName: service.name,
      serviceId: service.id,
      date,
      availabilityIds: selectedSlots.map((slot) => slot.id),
      startsAt,
      endsAt,
      timezone: availability.data.timezone,
      estimatedAmount,
      currency: availability.data.currency,
    }, companion.data.services.map(option => option.id));
    if (result !== "added") {
      if (result === "duplicate") toast.info(t("cart.duplicateSlot"));
      else toast.error(t("cart.overlappingSlot"));
      returnToReservation.current = true;
      setReserved(false);
      return;
    }
    flyToCart(thumb.current);
    setReserved(false);
    setAdded(true);
  };

  const profile = companion.data.profile;
  const editorial = editorialHosts.find(host => host.slug === profile.slug);
  const portrait = profile.portraitUrl || editorial?.portraitUrl;
  const slotTime = (value: string) => formatHour(value, companion.data.timezone, language);
  return (
    <div className="detail-page companion-detail-page">
      <ProfileSpread name={companion.data.displayName} profile={profile} editorial={editorial} />
      <div className="companion-booking-layout">
      <section className="availability-section">
        <Ratings ratings={profile.ratings} />
        {availabilityIntro}
        {calendar}
          {companion.data.services.length > 1 && <div className="availability-fields">
            <label>
              {t("common.service")}
              <select
                value={serviceId}
                onChange={(event) => {
                  setServiceId(event.target.value);
                  setSelectedIds([]);
                  setAdded(false);
                  setReserved(false);
                }}
              >
                {companion.data.services.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.name} ·{" "}
                    {formatMoney(item.baseHourlyPriceAmount, item.currency, language)}
                    {t("common.perHour")}
                  </option>
                ))}
              </select>
            </label>

          </div>}
        {availability.isLoading && (
          <LoadingState>{t("companion.checkingAvailability")}</LoadingState>
        )}
        {availability.isError && (
          <ErrorState
            error={availability.error}
            retry={() => void availability.refetch()}
          />
        )}
        {availability.data && <HourPicker availability={availability.data} day={companion.data.serviceDay} selected={selectedSlots}
          onSelect={ids => { setSelectedIds(ids); setReserved(false); setAdded(false); }} />}
        {selectedIds.length > 0 && selectedSlots.length === 0 && (
          <p className="booking-feedback" role="status">{t("companion.availabilityChangedChooseYourHoursAgain")}</p>
        )}
        {availability.data && (
          <div className="booking-actions">
            <p>{t("host.Total")} <strong>{formatMoney(estimatedAmount, availability.data!.currency, language)}</strong></p>
            <button ref={reservationTrigger} className="button button-accent" type="button" disabled={added || reserved || !selectedSlots.length} onClick={() => setReserved(true)}>
              {t(added ? "companion.inYourCart" : reserved ? "host.reserved" : "companion.reserveThisSlot")}
            </button>
            {added && <Link ref={cartLink} className="lv-text-link" to="/trip">{t("cart.viewCart")}</Link>}
          </div>
        )}
        {selectedSlots.length > 0 && reserved && (
          <ReservationBar>
            <div ref={thumb} className="reservation-thumb" aria-hidden="true">
              {portrait ? <img src={portrait} alt="" /> : companion.data.displayName.slice(0, 1)}
            </div>
            <div className="reservation-info">
              <span className="reservation-name">{companion.data.displayName}</span>
              <span>{new Date(date + "T12:00:00").toLocaleDateString(language, { month: "short", day: "numeric" })} · {slotTime(selectedSlots[0].startsAt)}–{slotTime(selectedSlots.at(-1)!.endsAt)} · {t("orders.hours", { count: selectedSlots.length })}</span>
              <div className="reservation-total">
                <span>{t("host.Total")}</span>
                <strong>{formatMoney(estimatedAmount, availability.data!.currency, language)}</strong>
              </div>
            </div>
            <div className="reservation-actions">
              <button className="reservation-remove" type="button" onClick={() => {
                returnToReservation.current = true;
                setReserved(false);
              }}>{t("cart.remove")}</button>
              <button ref={confirmReservation} className="button button-accent" type="button" onClick={addSelection}>{t("companion.addToMyCart")}</button>
            </div>
          </ReservationBar>
        )}
        <Link className="host-return" to="/companions#hosts">{t("host.backAll")} →</Link>
      </section>
      <HostProfile profile={profile} slug={profile.slug} />
      </div>
    </div>
  );
}
