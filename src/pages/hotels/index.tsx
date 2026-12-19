import { Link } from "../../routing/navigation";
import "./index.less";
import { useState } from "react";
import { hotelCollection } from "./collection";
import { isoDateAfter } from "../../catalog/format";
import { useLanguage } from "../../i18n/LanguageProvider";

export function HotelPreviewPage() {
  const { t, language } = useLanguage();
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const tomorrow = checkIn ? new Date(Date.parse(checkIn) + 86_400_000).toISOString().slice(0, 10) : isoDateAfter(1);
  return (
    <div className="hotels-design editorial-design">
      <section id="top" className="relative min-h-[78vh] flex items-center bg-ink">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=2200&q=80&auto=format&fit=crop" alt={t("hotelsDesign.shanghaiLuxuryHotel")} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 hero-overlay" style={{"backgroundImage":"linear-gradient(180deg, rgba(21, 20, 20, 0.55) 0%, rgba(21, 20, 20, 0.15) 30%, rgba(21, 20, 20, 0.15) 55%, rgba(21, 20, 20, 0.6) 100%)","backgroundPosition":"0% 0%","backgroundSize":"auto","backgroundRepeat":"repeat","backgroundOrigin":"padding-box","backgroundClip":"border-box","backgroundAttachment":"scroll","backgroundColor":"transparent","background":"linear-gradient(180deg, rgba(21, 20, 20, 0.55) 0%, rgba(21, 20, 20, 0.15) 30%, rgba(21, 20, 20, 0.15) 55%, rgba(21, 20, 20, 0.6) 100%)"}} />
        <div className="absolute inset-0 hero-text-scrim hidden md:block" />
        <div className="absolute inset-0 hero-text-scrim-mobile md:hidden" />
        <div className="absolute top-0 inset-x-0 h-24" />
        <div className="relative w-full max-w-8xl mx-auto px-6 lg:px-10 pb-14 md:pb-20 pt-36 md:pt-44">
          <div className="max-w-4xl">
            <p className="eyebrow-light mb-5">{t("hotelsDesign.shanghaiLuxuryHotels")}</p>
            <h1 className="display-xl text-paper"><span className="block text-[clamp(1.35rem,2.6vw,2.1rem)] leading-[1.22] tracking-[-0.005em] text-paper/90">{t("hotelsDesign.theFinestRoomsInShanghai")}</span><span className="block mt-3 md:mt-4 text-[clamp(2rem,4.8vw,3.9rem)] leading-[1.08]">{t("hotelsDesign.atThe")} <span className="script-italic text-bronze-soft font-medium text-[1.28em] leading-none">{t("hotelsDesign.lowest")}</span> {t("hotelsDesign.rate")}<br />{t("hotelsDesign.inTheMarket")}</span></h1>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-paper/80 font-ui text-[11px] tracking-[0.18em] uppercase">
              <span className="flex items-center gap-2"><span className="text-bronze-soft">{"✓"}</span> {t("hotelsDesign.dailyPriceChecks")}</span>
              <span className="flex items-center gap-2"><span className="text-bronze-soft">{"✓"}</span> {t("hotelsDesign.noBookingFee")}</span>
              <span className="flex items-center gap-2"><span className="text-bronze-soft">{"✓"}</span> {t("hotelsDesign.lowestRateGuaranteed")}</span>
            </div>
          </div>
          <div className="mt-20 md:mt-24">
            <div className="search-sticky-sentinel" id="searchStickySentinel" />
            <div className="search-sticky-wrap" id="searchStickyWrap">
              <form className="search-bar" onSubmit={event => event.preventDefault()}>
                <div className="search-field search-field-destination">
                  <div className="search-destination-brand">
                    <svg className="search-landmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20" />
                      <circle cx="12" cy="6.5" r="2" />
                      <circle cx="12" cy="14" r="3.5" />
                      <path d="M8 22c0-4 1.5-6 4-6s4 2 4 6" />
                    </svg>
                    <div className="search-input-wrap">
                      <label>{t("hotelsDesign.destination")}</label>
                      <span className="search-locked-note">{t("hotelsDesign.shanghaiOnly")}</span>
                    </div>
                  </div>
                  <div className="search-destination-city">{t("homeDesign.shanghai")}</div>
                </div>
                <div className="search-field search-field-hotel" id="hotelField">
                  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <div className="search-input-wrap">
                    <label>{t("hotelsDesign.hotel")}</label>
                    <input type="text" id="hotelNameInput" placeholder={t("hotelsDesign.whichHotel")} autoComplete="off" disabled aria-label={t("hotelsDesign.hotelSearchComingSoon")} title={t("hotelsDesign.hotelBookingIsComingSoon")} />
                  </div>
                  <div className="hotel-suggestions" id="hotelSuggestions" style={{"display":"none"}} />
                </div>
                <div className="search-divider" />
                <div className="search-field search-field-dates" id="dateTrigger">
                  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <div className="search-input-wrap">
                    <label>{t("hotelsDesign.dates")}</label>
                    <details className="preview-picker" name="hotel-options"><summary className="search-trigger">{checkIn || t("hotelsDesign.checkIn")} → {checkOut || t("hotelsDesign.checkOut")}</summary>
                      <div><label>{t("hotelsDesign.checkIn")}<input type="date" min={isoDateAfter(0)} value={checkIn} onChange={event => { const value = event.target.value; setCheckIn(value); if (checkOut <= value) setCheckOut(""); }} /></label>
                      <label>{t("hotelsDesign.checkOut")}<input type="date" min={tomorrow} value={checkOut} onChange={event => setCheckOut(event.target.value)} /></label></div>
                    </details>
                  </div>
                </div>
                <div className="search-divider" />
                <div className="search-field search-field-guests" id="guestTrigger">
                  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <path d="M20 8v6" />
                    <path d="M23 11h-6" />
                  </svg>
                  <div className="search-input-wrap">
                    <label>{t("hotelsDesign.guests")}</label>
                    <details className="preview-picker" name="hotel-options"><summary className="search-trigger">{adults === 1 && !children ? t("hotelsDesign.1Adult0Children") : t("hotels.guestTotal", { adults, children })}</summary>
                      <div><label>{t("hotels.adults")}<input type="number" min="1" max="20" value={adults} onChange={e => setAdults(Math.min(20, Math.max(1, Number(e.target.value))))} /></label>
                      <label>{t("hotels.children")}<input type="number" min="0" max="20" value={children} onChange={e => setChildren(Math.min(20, Math.max(0, Number(e.target.value))))} /></label></div>
                    </details>
                  </div>
                </div>
                <button type="submit" className="search-submit" id="searchSubmitBtn" aria-label={t("hotelsDesign.hotelSearchComingSoon")} title={t("hotelsDesign.hotelBookingIsComingSoon")} disabled><span className="coming-soon-badge">{t("homeDesign.comingSoon")}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg></button>
              </form>
            </div>
            <div className="search-sticky-placeholder" id="searchStickyPlaceholder" />
          </div>
        </div>
      </section>
      <section className="bg-ink text-paper py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{"backgroundImage":"radial-gradient(rgba(246, 246, 242, 0.6) 1px, transparent 1px)","backgroundSize":"28px 28px"}} />
        <div className="relative max-w-8xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow-light mb-5">{t("hotelsDesign.thePricePromise")}</p>
              <h2 className="display-lg text-[clamp(2rem,4vw,3.2rem)]"> {t("hotelsDesign.donT")} <span className="script-italic text-bronze-soft font-normal">{t("hotelsDesign.overpay")}</span></h2>
              <p className="mt-6 text-paper/75 text-[15px] md:text-base leading-relaxed font-light"> {t("hotelsDesign.theSameRoomTheSameNightThe")} </p>
              <p className="mt-6 text-paper/60 text-[14px] leading-relaxed font-light"> {t("hotelsDesign.weReCheckEveryRateOnThis")} </p>
            </div>
            <div className="lg:col-span-7">
              <div className="border border-white/12 p-6 md:p-9">
                <div className="flex items-baseline justify-between gap-4 pb-5 mb-2 border-b border-white/15">
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase font-ui text-paper/55">{t("hotelsDesign.sampleBooking")}</p>
                    <p className="display-md text-xl mt-1.5">{t("hotelsDesign.deluxeKing2Nights")}</p>
                  </div>
                  <p className="text-[11px] tracking-[0.14em] uppercase font-ui text-paper/55 text-right">{t("hotelsDesign.1416Mar2027")}</p>
                </div>
                <div className="cmp-row text-paper/70">
                  <span className="font-ui text-[13px] tracking-[0.1em] uppercase">{t("hotelsDesign.bookingCom")}</span>
                  <span className="cmp-strike text-paper/45 text-sm"><span className="cur">{"$"}</span>{"7,840"}</span>
                  <span className="text-[11px] tracking-[0.14em] uppercase text-paper/40 font-ui w-20 text-right">{"+"}<span className="cur">{"$"}</span><span className="price-num">{"1,440"}</span></span>
                </div>
                <div className="cmp-row text-paper/70">
                  <span className="font-ui text-[13px] tracking-[0.1em] uppercase">{t("hotelsDesign.expedia")}</span>
                  <span className="cmp-strike text-paper/45 text-sm"><span className="cur">{"$"}</span>{"7,600"}</span>
                  <span className="text-[11px] tracking-[0.14em] uppercase text-paper/40 font-ui w-20 text-right">{"+"}<span className="cur">{"$"}</span><span className="price-num">{"1,200"}</span></span>
                </div>
                <div className="cmp-row text-paper/70">
                  <span className="font-ui text-[13px] tracking-[0.1em] uppercase">{t("hotelsDesign.agoda")}</span>
                  <span className="cmp-strike text-paper/45 text-sm"><span className="cur">{"$"}</span>{"7,320"}</span>
                  <span className="text-[11px] tracking-[0.14em] uppercase text-paper/40 font-ui w-20 text-right">{"+"}<span className="cur">{"$"}</span><span className="price-num">{"920"}</span></span>
                </div>
                <div className="cmp-row text-paper/70">
                  <span className="font-ui text-[13px] tracking-[0.1em] uppercase">{t("hotelsDesign.hotelDirect")}</span>
                  <span className="cmp-strike text-paper/45 text-sm"><span className="cur">{"$"}</span>{"7,900"}</span>
                  <span className="text-[11px] tracking-[0.14em] uppercase text-paper/40 font-ui w-20 text-right">{"+"}<span className="cur">{"$"}</span><span className="price-num">{"1,500"}</span></span>
                </div>
                <div className="cmp-row is-ours">
                  <div>
                    <span className="font-display text-2xl text-paper">{t("homeDesign.l")}</span>
                    <span className="block text-[10px] tracking-[0.2em] uppercase font-ui text-bronze-soft mt-1">{t("hotelsDesign.ourRate")}</span>
                  </div>
                  <span className="price-from text-3xl text-paper"><span className="cur">{"$"}</span>{"6,400"}</span>
                  <span className="text-[11px] tracking-[0.14em] uppercase font-ui text-bronze-soft w-20 text-right">{t("hotelsDesign.youSave")} <span className="price-num">{"920"}</span></span>
                </div>
                <p className="mt-6 pt-5 border-t border-white/10 text-[11px] leading-relaxed text-paper/45 font-ui tracking-wide"> {t("hotelsDesign.illustrativeComparisonDeluxeKing2Nights14")} </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="grandest" className="bg-paper py-20 md:py-28">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12 md:mb-16">
            <p className="eyebrow mb-4">{t("hotelsDesign.hotels")}</p>
            <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink"> {t("hotelsDesign.theGrandestTheMost")} <span className="script-italic text-bronze font-normal">{t("hotelsDesign.distinctive")}</span></h2>
            <p className="mt-5 text-ink/70 text-[15px] leading-relaxed"> {t("hotelsDesign.fromTheHousesEveryoneHasHeardOf")} </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-10 is-preview-only" id="hotelResultsHeader" inert>
            <p className="text-[12px] tracking-[0.18em] uppercase font-ui text-muted"> {t("hotelsDesign.showing")} <span id="hotelCount">{hotelCollection.length}</span> {t("hotelsDesign.hotelsSortedBy")} <span id="sortLabel" className="text-ink">{t("hotelsDesign.editorSPick")}</span></p>
            <div className="sort-controls flex flex-wrap items-center gap-2 text-[12px] font-ui">
              <span className="text-muted tracking-[0.18em] uppercase mr-1">{t("hotelsDesign.sort")}</span>
              <button className="sort-btn is-active" data-sort="default" type="button"> {t("hotelsDesign.editorSPickAlt")} </button>
              <button className="sort-btn" data-sort="price-desc" type="button"> {t("hotelsDesign.price")} <span className="text-bronze">{"↓"}</span></button>
              <button className="sort-btn" data-sort="price-asc" type="button"> {t("hotelsDesign.price")} <span className="text-bronze">{"↑"}</span></button>
              <button className="sort-btn" data-sort="stars-desc" type="button"> {t("hotelsDesign.stars")} <span className="text-bronze">{"↓"}</span></button>
            </div>
          </div>
          <div className="space-y-8 md:space-y-10" id="hotelList">
            <div className="hotels-veil">
              <div className="hotels-veil-card">
                <p className="eyebrow">{t("homeDesign.comingSoon")}</p>
                <h3>{t("homeDesign.hotelBookingOpensSoon")}</h3>
                <p>{t("hotelsDesign.weReHandPickingShanghaiSFinest")}</p>
                <Link className="hotels-veil-link" to="/companions">{t("hotelsDesign.meetTheHosts")}</Link>
              </div>
            </div>
            {hotelCollection.map(hotel => <article key={hotel.name} className="grid md:grid-cols-2 border border-line bg-paper" inert>
              <div className="hotel-img-collage">{hotel.images.map((src, index) => <img key={src} src={src} alt="" loading="lazy" className={index ? "collage-sub" : "collage-main"} />)}</div>
              <div className="p-6 md:p-8"><span className="text-bronze">{"★".repeat(hotel.stars)}</span><h3 className="display-md text-2xl">{t(hotel.name)}</h3><p className="mt-3 text-sm">{t(hotel.description)}</p>
                <p className="price-label mt-6">{t("homeDesign.ourPrice")}</p><strong>{new Intl.NumberFormat(language, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(hotel.price)}</strong></div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="bg-paper py-20 md:py-28">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">{t("hotelsDesign.goodToKnow")}</p>
            <h2 className="display-lg text-[clamp(1.9rem,3.4vw,2.6rem)] text-ink"> {t("hotelsDesign.beforeYou")} <span className="script-italic text-bronze font-normal">{t("hotelsDesign.book")}</span></h2>
            <a href="#help" className="mt-7 link-arrow inline-flex">{t("hotelsDesign.allQuestions")} <span className="a">{"→"}</span></a>
          </div>
          <div className="lg:col-span-8 space-y-8">
            <div className="pb-8 border-b border-line">
              <h3 className="display-md text-xl text-ink mb-3">{t("hotelsDesign.howDoesBookingActuallyWork")}</h3>
              <p className="text-ink/70 text-[15px] leading-relaxed max-w-2xl"> {t("hotelsDesign.pickARoomAndItDropsInto")} <span className="text-ink">{t("homeDesign.myService")}</span>{t("hotelsDesign.addALocalHostThatSThe")} </p>
            </div>
            <div className="pb-8 border-b border-line">
              <h3 className="display-md text-xl text-ink mb-3">{t("hotelsDesign.whatSTheCancellationPolicy")}</h3>
              <p className="text-ink/70 text-[15px] leading-relaxed max-w-2xl"> {t("hotelsDesign.freeCancellationUpTo7DaysBefore")} </p>
            </div>
            <div>
              <h3 className="display-md text-xl text-ink mb-3">{t("hotelsDesign.whyDoYouNeedMyPassportDetails")}</h3>
              <p className="text-ink/70 text-[15px] leading-relaxed max-w-2xl"> {t("hotelsDesign.chineseLawRequiresEveryHotelToRegister")} </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
