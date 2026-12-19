import { Link } from "../../routing/navigation";
import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";
import { useAuth } from "../../auth/AuthProvider";
import { useEffect, useRef } from "react";
import { useEntrance } from "../../motion/useEntrance";

export function HomePage() {
  const { t } = useLanguage();
  const { identity } = useAuth();
  const root = useRef<HTMLDivElement>(null);
  useEntrance(root, "[data-enter]");
  useEffect(() => {
    const hero = root.current?.querySelector("#top");
    if (!hero) return;
    const cue = hero.querySelector(".scroll-cue");
    const onScroll = () =>
      cue?.classList.toggle("is-hidden", window.scrollY > 60);
    let visible = true;
    const updateMotion = () =>
      hero.classList.toggle("is-paused", !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    });
    observer.observe(hero);
    document.addEventListener("visibilitychange", updateMotion);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateMotion);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div
      className="home-design editorial-design"
      ref={root}
      data-session={identity ? "member" : "guest"}
    >
      <section
        id="top"
        className="relative min-h-[100vh] flex items-end overflow-hidden bg-ink"
      >
        <div className="absolute inset-0">
          <img
            id="heroImg"
            src="/images/shanghai-banner-2.webp"
            alt={t("homeDesign.shanghaiPudongSkylineAtNight")}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 hero-overlay" />
        <div
          id="heroClouds"
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <div className="hero-mist" />
        </div>
        <div className="absolute inset-0 hero-text-scrim hidden md:block" />
        <div className="absolute inset-0 hero-text-scrim-mobile md:hidden" />
        <div id="heroBeacon" className="hero-beacon-layer">
          <span className="hero-beacon-dot" />
        </div>
        <div className="absolute top-0 inset-x-0 h-32 md:h-40" />
        <div className="absolute top-28 md:top-32 right-6 md:right-10 hidden md:flex items-center gap-2 text-paper/85 font-ui text-[11px] tracking-[0.2em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
          {t("homeDesign.nowBookingShanghai")}
        </div>
        <div className="relative w-full max-w-8xl mx-auto px-6 lg:px-10 pb-16 md:pb-24 lg:pb-28 pt-40 md:pt-52">
          <div className="max-w-4xl">
            <h1
              className="display-xl text-paper text-[clamp(2.8rem,9.5vw,7.6rem)]"
              style={{
                lineHeight: "1",
                textShadow:
                  "0 2px 18px rgba(21,20,20,0.45), 0 1px 3px rgba(21,20,20,0.5)",
              }}
              data-enter=""
            >
              <span
                style={{
                  display: "block",
                  fontSize: "0.62em",
                  fontWeight: "700",
                  letterSpacing: ".02em",
                }}
              >
                {t("homeDesign.experience")}
              </span>
              <span
                style={{
                  position: "relative",
                  display: "block",
                  marginLeft: "1.05em",
                  fontWeight: "700",
                  letterSpacing: "-.015em",
                  marginTop: "0.1em",
                  marginBottom: "0.18em",
                }}
              >
                <img
                  src="/images/seal-shanghai.webp"
                  alt={t("shanghaiImages.seal")}
                  style={{
                    position: "absolute",
                    left: "-0.72em",
                    bottom: "-0.02em",
                    height: "0.92em",
                    width: "auto",
                  }}
                />{" "}
                {t("homeDesign.shanghai")}{" "}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.62em",
                  fontWeight: "700",
                  letterSpacing: ".02em",
                }}
              >
                <span
                  className="script-italic text-bronze-soft"
                  style={{ fontWeight: "500" }}
                >
                  {t("homeDesign.simply")}
                </span>{" "}
                {t("homeDesign.feelEverything")}
                <span className="text-bronze-soft">{"."}</span>
              </span>
            </h1>
            <p
              className="mt-8 md:mt-10 max-w-3xl text-paper/85 text-[15px] md:text-[17px] leading-relaxed font-light"
              style={{ textShadow: "0 1px 14px rgba(21,20,20,0.5)" }}
              data-enter=""
            >
              {" "}
              {t("homeDesign.aLuxuryHotelAtTheLowestPublicly")}{" "}
              <span className="text-paper">
                {t("homeDesign.oneWorryFreeBlockOfTimeIn")}
              </span>
            </p>
            <div
              className="mt-10 md:mt-12 flex flex-wrap items-center gap-3 md:gap-4"
              data-enter=""
            >
              <Link to="/hotels" className="btn-primary guest-only">
                {t("homeDesign.planMyStay")}{" "}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link to="/register" className="btn-ghost guest-only">
                {t("homeDesign.joinUs")}
              </Link>
              <Link to="/orders" className="btn-primary auth-only">
                {t("homeDesign.myService")}{" "}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link to="/companions" className="btn-ghost auth-only">
                {t("homeDesign.browseHosts")}
              </Link>
            </div>
          </div>
        </div>
        <div className="scroll-cue hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-paper/70 font-ui text-[10px] tracking-[0.3em] uppercase">
          <span>{t("homeDesign.scroll")}</span>
          <span className="scroll-track">
            <span className="scroll-dot" />
          </span>
        </div>
      </section>
      <section id="what-is" className="bg-paper py-24 md:py-32">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/images/bund-night.webp"
                alt={t("homeDesign.theBundAtNight")}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-ui tracking-[0.18em] uppercase text-muted">
              {t("homeDesign.theBundShanghai818Pm")}
            </p>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="display-lg text-[clamp(1.8rem,3vw,2.6rem)] text-ink">
              {t("homeDesign.whatIs")}{" "}
              <span className="script-italic text-bronze font-normal">
                {t("homeDesign.l")}
              </span>
            </h2>
            <h2 className="display-lg text-[clamp(2rem,3.8vw,3.2rem)] text-ink max-w-2xl mt-4">
              {" "}
              {t("homeDesign.aWorryFreeTripALocalExperience")}{" "}
              <span className="script-italic text-bronze font-normal">
                {t("homeDesign.worthRemembering")}
              </span>
            </h2>
            <div className="mt-8 body-serif max-w-xl space-y-5">
              <p className="text-[1.28rem] md:text-[1.32rem]">
                {" "}
                {t("homeDesign.weSecureTheBestPubliclyAvailableRate")}{" "}
              </p>
              <p className="text-ink/70 text-base md:text-[1.05rem]">
                {" "}
                {t("homeDesign.noTourBusesNoCommissionDrivenUpsells")}{" "}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href="#how" className="link-arrow">
                {t("homeDesign.howItWorks")} <span className="a">{"→"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        id="my-service"
        className="bg-ink text-paper py-24 md:py-32 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(246, 246, 242, 0.6) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-8xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow-light mb-5">
              {t("homeDesign.myServiceTheServicePuzzle")}
            </p>
            <h2 className="display-lg text-[clamp(2.2rem,4.6vw,3.8rem)] max-w-2xl">
              {" "}
              {t("homeDesign.oneStayTwoPieces")}
              <br />
              <span className="script-italic text-bronze-soft font-normal">
                {t("homeDesign.threePeople")}
              </span>{" "}
              {t("homeDesign.noMiddlemen")}{" "}
            </h2>
            <p className="mt-7 text-paper/75 text-[15px] md:text-[17px] leading-relaxed max-w-2xl font-light">
              {" "}
              {t("homeDesign.yourStayIsStaffedByASmall")}{" "}
            </p>
            <p className="mt-4 text-[12px] tracking-[0.18em] uppercase font-ui text-paper/45">
              {" "}
              {t("homeDesign.localHostAvailableNowHotelComingSoon")}{" "}
            </p>
          </div>
          <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/8">
            <article className="bg-ink p-8 md:p-10 group">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="num-display text-5xl text-bronze-soft">
                  {"01"}
                </span>
                <span className="eyebrow-light text-paper/55">
                  {t("homeDesign.theLocalHost")}
                </span>
              </div>
              <h3 className="display-md text-2xl md:text-[28px] mb-5">
                {t("homeDesign.yourShanghaiFriend")}
                <br />
                {t("homeDesign.onTheGround")}
              </h3>
              <p className="text-paper/70 leading-relaxed font-light">
                {" "}
                {t("homeDesign.aHostWhoLivesHereAndShows")}{" "}
              </p>
              <Link to="/companions" className="mt-8 link-arrow">
                {t("homeDesign.meetTheHosts")} <span className="a">{"→"}</span>
              </Link>
            </article>
            <article className="bg-ink p-8 md:p-10 group">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="num-display text-5xl text-bronze-soft">
                  {"02"}
                </span>
                <span className="eyebrow-light text-paper/55">
                  {t("homeDesign.theLuxuryHotel")}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bronze/60 bg-bronze/15 px-2.5 py-1 mb-3 text-[10px] tracking-[0.18em] uppercase font-ui text-bronze-soft">
                <svg
                  className="text-bronze"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <circle cx="6" cy="6" r="5" />
                  <path
                    d="M6 3.4v2.8l1.9 1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t("homeDesign.hotelComingSoon")}
              </span>
              <h3 className="display-md text-2xl md:text-[28px] mb-5">
                {t("homeDesign.bestRateBooking")}
                <br />
                {t("homeDesign.noPlatformTax")}
              </h3>
              <p className="text-paper/70 leading-relaxed font-light">
                {" "}
                {t("homeDesign.hotelBookingOpensSoonWeReHand")}{" "}
              </p>
              <span className="mt-8 inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase font-ui text-bronze-soft/70 cursor-not-allowed">
                {t("homeDesign.bookingOpensSoon")}
              </span>
            </article>
            <article className="bg-ink p-8 md:p-10 group">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="num-display text-5xl text-bronze-soft">
                  {"03"}
                </span>
                <span className="eyebrow-light text-paper/55">
                  {t("homeDesign.theConcierge")}
                </span>
              </div>
              <h3 className="display-md text-2xl md:text-[28px] mb-5">
                {t("homeDesign.aSinglePointOfContact")}
                <br />
                {t("homeDesign.alwaysReachable")}
              </h3>
              <p className="text-paper/70 leading-relaxed font-light">
                {" "}
                {t("homeDesign.fromTheMomentYouBookToThe")}{" "}
              </p>
              <Link to="/orders" className="mt-8 link-arrow">
                {t("homeDesign.startAConversation")}{" "}
                <span className="a">{"→"}</span>
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section
        id="hosts"
        className="bg-paper-warm paper-grain pt-24 pb-14 md:pt-32 md:pb-20"
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-16">
            <div className="max-w-2xl">
              <p className="eyebrow mb-5">{t("homeDesign.theHosts")}</p>
              <h2 className="display-lg text-[clamp(2.2rem,4.6vw,3.8rem)] text-ink">
                {" "}
                {t("homeDesign.peopleWhoTreatShanghai")}{" "}
                <span className="script-italic text-bronze font-normal">
                  {t("homeDesign.likeHome")}
                </span>
              </h2>
              <p className="mt-6 text-ink/70 text-[15px] md:text-base leading-relaxed max-w-xl">
                {" "}
                {t("homeDesign.yourHostTakesYouPastTheGuidebook")}{" "}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/companions" className="link-arrow whitespace-nowrap">
                {t("homeDesign.meetAllHosts")} <span className="a">{"→"}</span>
              </Link>
            </div>
          </div>
          <div className="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-7 md:gap-y-14 -mx-6 md:mx-0">
            <div className="md:contents flex gap-5 overflow-x-auto no-scrollbar px-6 md:px-0 snap-x snap-mandatory">
              <article className="group flex-shrink-0 w-[78vw] sm:w-[60vw] md:w-auto md:flex-shrink snap-start">
                <Link
                  to="/companions/mei-lin"
                  className="block img-zoom aspect-[2/3] overflow-hidden bg-ink-soft"
                >
                  <img
                    src="/images/host-01.webp"
                    alt={t("homeDesign.meiLin")}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="pt-6">
                  <h3 className="index-host-name">{t("homeDesign.meiLin")}</h3>
                  <p className="host-scores mt-3 mb-3">
                    <span>{t("homeDesign.sights92")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.food81")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.nightlife69")}</span>
                  </p>
                  <p className="text-ink/75 text-[14px] leading-relaxed">
                    {" "}
                    {t("homeDesign.bornAndRaisedInShanghaiQuietLanes")}{" "}
                  </p>
                  <Link to="/companions/mei-lin" className="mt-5 link-arrow">
                    {t("homeDesign.viewProfile")}{" "}
                    <span className="a">{"→"}</span>
                  </Link>
                </div>
              </article>
              <article className="group flex-shrink-0 w-[78vw] sm:w-[60vw] md:w-auto md:flex-shrink snap-start">
                <Link
                  to="/companions/xiao-yu"
                  className="block img-zoom aspect-[2/3] overflow-hidden bg-ink-soft"
                >
                  <img
                    src="/images/host-02.webp"
                    alt={t("homeDesign.xiaoYu")}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="pt-6">
                  <h3 className="index-host-name">{t("homeDesign.xiaoYu")}</h3>
                  <p className="host-scores mt-3 mb-3">
                    <span>{t("homeDesign.sights85")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.food76")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.nightlife72")}</span>
                  </p>
                  <p className="text-ink/75 text-[14px] leading-relaxed">
                    {" "}
                    {t("homeDesign.goldenHourWalksAlongTheBundHidden")}{" "}
                  </p>
                  <Link to="/companions/xiao-yu" className="mt-5 link-arrow">
                    {t("homeDesign.viewProfile")}{" "}
                    <span className="a">{"→"}</span>
                  </Link>
                </div>
              </article>
              <article className="group flex-shrink-0 w-[78vw] sm:w-[60vw] md:w-auto md:flex-shrink snap-start">
                <Link
                  to="/companions/an-qi"
                  className="block img-zoom aspect-[2/3] overflow-hidden bg-ink-soft"
                >
                  <img
                    src="/images/host-03.webp"
                    alt={t("homeDesign.anQi")}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="pt-6">
                  <h3 className="index-host-name">{t("homeDesign.anQi")}</h3>
                  <p className="host-scores mt-3 mb-3">
                    <span>{t("homeDesign.sights85")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.food85")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.nightlife73")}</span>
                  </p>
                  <p className="text-ink/75 text-[14px] leading-relaxed">
                    {" "}
                    {t("homeDesign.galleryHoppingAtM50WhileThePaint")}{" "}
                  </p>
                  <Link to="/companions/an-qi" className="mt-5 link-arrow">
                    {t("homeDesign.viewProfile")}{" "}
                    <span className="a">{"→"}</span>
                  </Link>
                </div>
              </article>
              <article className="group flex-shrink-0 w-[78vw] sm:w-[60vw] md:w-auto md:flex-shrink snap-start">
                <Link
                  to="/companions/lin-na"
                  className="block img-zoom aspect-[2/3] overflow-hidden bg-ink-soft"
                >
                  <img
                    src="/images/host-04.webp"
                    alt={t("homeDesign.linNa")}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="pt-6">
                  <h3 className="index-host-name">{t("homeDesign.linNa")}</h3>
                  <p className="host-scores mt-3 mb-3">
                    <span>{t("homeDesign.sights81")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.food80")}</span>
                    <span className="sep">{"|"}</span>
                    <span>{t("homeDesign.nightlife88")}</span>
                  </p>
                  <p className="text-ink/75 text-[14px] leading-relaxed">
                    {" "}
                    {t("homeDesign.treatsTheCityLikeATreasureMap")}{" "}
                  </p>
                  <Link to="/companions/lin-na" className="mt-5 link-arrow">
                    {t("homeDesign.viewProfile")}{" "}
                    <span className="a">{"→"}</span>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section id="hotels" className="bg-paper pt-24 md:pt-32 pb-14 md:pb-20">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-16">
            <div className="max-w-2xl">
              <p className="eyebrow mb-5">
                {t("homeDesign.mostLuxuriousMostDistinctive")}
              </p>
              <h2 className="display-lg text-[clamp(2.2rem,4.6vw,3.8rem)] text-ink">
                {" "}
                {t("homeDesign.shanghaiSMost")}{" "}
                <span className="script-italic text-bronze font-normal">
                  {t("homeDesign.distinctive")}
                </span>{" "}
                {t("homeDesign.stays")}{" "}
              </h2>
            </div>
            <Link
              to="/hotels"
              className="link-arrow whitespace-nowrap self-start md:self-end"
            >
              {t("homeDesign.allShanghaiHotels")}{" "}
              <span className="a">{"→"}</span>
            </Link>
          </div>
          <div className="home-hotels-preview">
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-7"
              inert
            >
              <article className="group border border-line bg-paper">
                <Link
                  to="/hotels"
                  className="block img-zoom bg-ink-soft"
                  aria-label={t("homeDesign.viewBundViewReserve")}
                >
                  <div className="hotel-img-collage">
                    <img
                      src="https://dimg04.c-ctrip.com/images//1mc4c12000cdecosp4DBD_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.bundViewReserve")}
                      className="collage-main tone-warm"
                    />
                    <img
                      src="https://dimg04.c-ctrip.com/images/02Y5v12000al9270i02CB_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.bundViewReserve")}
                      className="collage-sub tone-warm"
                    />
                    <img
                      src="https://dimg04.c-ctrip.com/images/02Y2n12000al91njz585E_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.bundViewReserve")}
                      className="collage-sub tone-warm"
                    />
                  </div>
                </Link>
                <div
                  className="p-6 flex flex-col"
                  style={{ minHeight: "280px" }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <h3 className="display-md text-2xl md:text-[26px] text-ink leading-tight">
                        {t("homeDesign.bundViewReserve")}
                      </h3>
                      <span
                        className="text-bronze text-[13px] tracking-[0.16em]"
                        style={{ transform: "translateY(0.06em)" }}
                      >
                        {"★★★★★"}
                      </span>
                    </div>
                    <p className="mt-3 text-ink/70 text-[14px] leading-relaxed">
                      {" "}
                      {t(
                        "homeDesign.anArtDecoLandmarkReimaginedFortyEight",
                      )}{" "}
                    </p>
                  </div>
                  <div className="mt-auto pt-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="price-label">
                        {t("homeDesign.ourPrice")}
                      </span>
                      <div className="price-from text-2xl text-ink mt-0.5">
                        <span className="cur">{"$"}</span>
                        {"3,200"}
                        <span className="text-xs text-muted font-ui font-light">
                          {t("homeDesign.night")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 mt-1.5">
                        <span className="price-strike">
                          <span className="cur">{"$"}</span>
                          {"4,600"}
                        </span>
                        <span className="save-badge">
                          {t("homeDesign.save")}{" "}
                          <span className="price-num">{"1,400"}</span>
                        </span>
                      </div>
                    </div>
                    <Link to="/hotels" className="btn-outline-ink">
                      {t("homeDesign.viewPrices")}
                    </Link>
                  </div>
                </div>
              </article>
              <article className="group border border-line bg-paper">
                <Link
                  to="/hotels"
                  className="block img-zoom bg-ink-soft"
                  aria-label={t("homeDesign.viewLaneHouse7")}
                >
                  <div className="hotel-img-collage">
                    <img
                      src="https://dimg04.c-ctrip.com/images//200o16000000zzx1p79D1_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.laneHouse7")}
                      className="collage-main tone-warm"
                    />
                    <img
                      src="https://dimg04.c-ctrip.com/images/02Y0v12000alcbi677475_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.laneHouse7")}
                      className="collage-sub tone-warm"
                    />
                    <img
                      src="https://dimg04.c-ctrip.com/images/02Y3r12000drs1nzk1B39_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.laneHouse7")}
                      className="collage-sub tone-warm"
                    />
                  </div>
                </Link>
                <div
                  className="p-6 flex flex-col"
                  style={{ minHeight: "280px" }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <h3 className="display-md text-2xl md:text-[26px] text-ink leading-tight">
                        {t("homeDesign.laneHouse7")}
                      </h3>
                      <span
                        className="text-bronze text-[13px] tracking-[0.16em]"
                        style={{ transform: "translateY(0.06em)" }}
                      >
                        {"★★★★"}
                        <span className="text-bronze/40">{"★"}</span>
                      </span>
                    </div>
                    <p className="mt-3 text-ink/70 text-[14px] leading-relaxed">
                      {" "}
                      {t("homeDesign.a1923LaneHouseTurnedTwelveSuite")}{" "}
                    </p>
                  </div>
                  <div className="mt-auto pt-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="price-label">
                        {t("homeDesign.ourPrice")}
                      </span>
                      <div className="price-from text-2xl text-ink mt-0.5">
                        <span className="cur">{"$"}</span>
                        {"4,800"}
                        <span className="text-xs text-muted font-ui font-light">
                          {t("homeDesign.night")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 mt-1.5">
                        <span className="price-strike">
                          <span className="cur">{"$"}</span>
                          {"6,500"}
                        </span>
                        <span className="save-badge">
                          {t("homeDesign.save")}{" "}
                          <span className="price-num">{"1,700"}</span>
                        </span>
                      </div>
                    </div>
                    <Link to="/hotels" className="btn-outline-ink">
                      {t("homeDesign.viewPrices")}
                    </Link>
                  </div>
                </div>
              </article>
              <article className="group border border-line bg-paper">
                <Link
                  to="/hotels"
                  className="block img-zoom bg-ink-soft"
                  aria-label={t("homeDesign.viewTheHeritageMansion")}
                >
                  <div className="hotel-img-collage">
                    <img
                      src="https://dimg04.c-ctrip.com/images//0204u120008ycpmg69D2B_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.theHeritageMansion")}
                      className="collage-main tone-warm"
                    />
                    <img
                      src="https://dimg04.c-ctrip.com/images/02Y3i12000amacv7j687C_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.theHeritageMansion")}
                      className="collage-sub tone-warm"
                    />
                    <img
                      src="https://dimg04.c-ctrip.com/images/02Y1j12000alvrx80F108_R_1080_808_Q90.jpg"
                      alt={t("homeDesign.theHeritageMansion")}
                      className="collage-sub tone-warm"
                    />
                  </div>
                </Link>
                <div
                  className="p-6 flex flex-col"
                  style={{ minHeight: "280px" }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <h3 className="display-md text-2xl md:text-[26px] text-ink leading-tight">
                        {t("homeDesign.theHeritageMansion")}
                      </h3>
                      <span
                        className="text-bronze text-[13px] tracking-[0.16em]"
                        style={{ transform: "translateY(0.06em)" }}
                      >
                        {"★★★★★"}
                      </span>
                    </div>
                    <p className="mt-3 text-ink/70 text-[14px] leading-relaxed">
                      {" "}
                      {t("homeDesign.twoHundredRoomsInA1929Neoclassical")}{" "}
                    </p>
                  </div>
                  <div className="mt-auto pt-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="price-label">
                        {t("homeDesign.ourPrice")}
                      </span>
                      <div className="price-from text-2xl text-ink mt-0.5">
                        <span className="cur">{"$"}</span>
                        {"2,600"}
                        <span className="text-xs text-muted font-ui font-light">
                          {t("homeDesign.night")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 mt-1.5">
                        <span className="price-strike">
                          <span className="cur">{"$"}</span>
                          {"3,800"}
                        </span>
                        <span className="save-badge">
                          {t("homeDesign.save")}{" "}
                          <span className="price-num">{"1,200"}</span>
                        </span>
                      </div>
                    </div>
                    <Link to="/hotels" className="btn-outline-ink">
                      {t("homeDesign.viewPrices")}
                    </Link>
                  </div>
                </div>
              </article>
            </div>
            <div className="home-hotels-veil">
              <div className="home-hotels-veil-card">
                <p className="eyebrow">{t("homeDesign.comingSoon")}</p>
                <h3>{t("homeDesign.hotelBookingOpensSoon")}</h3>
                <p>{t("homeDesign.weReHandPickingShanghaiSFinest")}</p>
                <Link className="home-hotels-veil-link" to="/companions">
                  {t("homeDesign.meetTheHost")}
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4">{t("homeDesign.bestRatePromise")}</p>
              <h3 className="display-md text-[clamp(1.6rem,2.6vw,2.2rem)] text-ink max-w-xl">
                {" "}
                {t("homeDesign.ifYouFindABetterPubliclyListed")}{" "}
              </h3>
            </div>
            <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-line flex items-center">
              <p className="text-ink/70 text-[15px] leading-relaxed">
                {" "}
                {t("homeDesign.everyLRateIsBenchmarkedDailyAgainst")}{" "}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="how"
        className="bg-ink text-paper pt-14 pb-24 md:pt-20 md:pb-32"
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14 md:mb-20">
            <p className="eyebrow mb-5">{t("homeDesign.howItWorksAlt")}</p>
            <h2 className="display-lg text-[clamp(2.2rem,4.6vw,3.8rem)] text-paper">
              {" "}
              {t("homeDesign.fourSteps")}{" "}
              <span className="script-italic text-bronze font-normal">
                {t("homeDesign.onePerson")}
              </span>{" "}
              {t("homeDesign.onTheOtherEnd")}{" "}
            </h2>
            <p className="mt-6 text-paper/65 text-[15px] md:text-base leading-relaxed max-w-2xl">
              {" "}
              {t("homeDesign.everyPlanIsBuiltAroundARequired")}{" "}
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 lg:gap-10 relative">
            <span className="hidden md:block absolute left-0 right-0 top-7 h-px bg-white/15" />
            <li className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="num-display text-3xl text-bronze">
                  {t("homeDesign.i")}
                </span>
                <span className="block md:hidden flex-1 h-px bg-white/15" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bronze/40 px-2.5 py-1 mb-2 text-[10px] tracking-[0.18em] uppercase font-ui text-bronze-soft">
                <svg
                  className="text-bronze"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <circle cx="6" cy="6" r="5" />
                  <path
                    d="M3.7 6.1l1.7 1.7 3-3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t("homeDesign.yourConcierge")}{" "}
                <span className="text-bronze-soft font-semibold">
                  {t("homeDesign.includedFree")}
                </span>
              </span>
              <h3 className="display-md text-xl text-ink mb-3">
                {t("homeDesign.tellUsYourTrip")}
              </h3>
              <p className="text-sm text-paper/65 leading-relaxed">
                {" "}
                {t("homeDesign.twoMinutesToSignUpAfterYou")}{" "}
              </p>
            </li>
            <li className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="num-display text-3xl text-bronze">
                  {t("homeDesign.ii")}
                </span>
                <span className="block md:hidden flex-1 h-px bg-white/15" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bronze/40 px-2.5 py-1 mb-2 text-[10px] tracking-[0.18em] uppercase font-ui text-bronze-soft">
                <svg
                  className="text-bronze"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <circle
                    cx="6"
                    cy="6"
                    r="5"
                    fill="currentColor"
                    fill-opacity="0.22"
                  />
                  <path
                    d="M3.7 6.1l1.7 1.7 3-3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t("homeDesign.localHost")}{" "}
                <span className="text-bronze-soft font-semibold">
                  {t("homeDesign.required")}
                </span>
              </span>
              <h3 className="display-md text-xl text-ink mb-3">
                {t("homeDesign.meetYourHost")}
              </h3>
              <p className="text-sm text-paper/65 leading-relaxed">
                {" "}
                {t("homeDesign.theHostIsTheHeartOfEvery")}{" "}
              </p>
            </li>
            <li className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="num-display text-3xl text-bronze">
                  {t("homeDesign.iii")}
                </span>
                <span className="block md:hidden flex-1 h-px bg-white/15" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bronze/60 bg-bronze/15 px-2.5 py-1 mb-2 text-[10px] tracking-[0.18em] uppercase font-ui text-bronze-soft">
                <svg
                  className="text-bronze"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <circle cx="6" cy="6" r="5" />
                  <path
                    d="M6 3.4v2.8l1.9 1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t("homeDesign.hotel")}{" "}
                <span className="text-bronze font-semibold">
                  {t("homeDesign.comingSoon")}
                </span>
              </span>
              <h3 className="display-md text-xl text-ink mb-3">
                {t("homeDesign.addWhatYouLike")}
              </h3>
              <p className="text-sm text-paper/65 leading-relaxed">
                {" "}
                {t("homeDesign.hotelBookingOpensSoonWeReHandAlt")}{" "}
              </p>
            </li>
            <li className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="num-display text-3xl text-bronze">
                  {t("homeDesign.iv")}
                </span>
                <span className="block md:hidden flex-1 h-px bg-white/15" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bronze/40 px-2.5 py-1 mb-2 text-[10px] tracking-[0.18em] uppercase font-ui text-bronze-soft">
                <svg
                  className="text-bronze"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <circle cx="6" cy="6" r="5" />
                  <path
                    d="M3.7 6.1l1.7 1.7 3-3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t("homeDesign.yourConcierge")}{" "}
                <span className="text-bronze-soft font-semibold">
                  {t("homeDesign.includedFree")}
                </span>
              </span>
              <h3 className="display-md text-xl text-ink mb-3">
                {t("homeDesign.coveredAllAlong")}
              </h3>
              <p className="text-sm text-paper/65 leading-relaxed">
                {" "}
                {t(
                  "homeDesign.questionsSchedulingCheckInGuidanceAnythingUrgent",
                )}{" "}
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="bg-paper py-0">
        <div className="grid grid-cols-4 md:grid-cols-12 gap-[3px]">
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.shikumen")}
          >
            <img
              src="/images/shanghai-shikumen.webp"
              alt={t("shanghaiImages.shikumen")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.bundArchitecture")}
          >
            <img
              src="/images/shanghai-bund-buildings.webp"
              alt={t("shanghaiImages.bundArchitecture")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.suzhouCreek")}
          >
            <img
              src="/images/shanghai-suzhou-creek.webp"
              alt={t("shanghaiImages.suzhouCreek")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.wukangMansion")}
          >
            <img
              src="/images/shanghai-wukang-building.webp"
              alt={t("shanghaiImages.wukangMansion")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.yuGarden")}
          >
            <img
              src="/images/shanghai-yuyuan.webp"
              alt={t("shanghaiImages.yuGarden")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.lanternFestival")}
          >
            <img
              src="/images/shanghai-yuyuan-lantern.webp"
              alt={t("shanghaiImages.lanternFestival")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.waterTown")}
          >
            <img
              src="/images/shanghai-watertown.webp"
              alt={t("shanghaiImages.waterTown")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.soupDumplings")}
          >
            <img
              src="/images/shanghai-xiaolongbao.webp"
              alt={t("shanghaiImages.soupDumplings")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.pipa")}
          >
            <img
              src="/images/shanghai-pipa.webp"
              alt={t("shanghaiImages.pipa")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.storytelling")}
          >
            <img
              src="/images/shanghai-luogushu.webp"
              alt={t("shanghaiImages.storytelling")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.embroidery")}
          >
            <img
              src="/images/shanghai-rongxiu.webp"
              alt={t("shanghaiImages.embroidery")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
          <div
            className="relative overflow-hidden"
            title={t("shanghaiImages.qipao")}
          >
            <img
              src="/images/shanghai-qipao.webp"
              alt={t("shanghaiImages.qipao")}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
          </div>
        </div>
      </section>
      <section
        id="plan"
        className="relative bg-ink text-paper py-24 md:py-32 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/shanghai-banner-2.webp"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <p className="eyebrow-light mb-5">
            {t("homeDesign.beginTheConversation")}
          </p>
          <h2 className="display-lg text-[clamp(2.2rem,5.2vw,4.4rem)]">
            {" "}
            {t("homeDesign.startYour")}{" "}
            <span className="script-italic text-bronze-soft font-normal">
              {t("homeDesign.shanghaiAlt")}
            </span>
          </h2>
          <p className="guest-only mt-7 text-paper/80 text-[15px] md:text-base max-w-xl mx-auto leading-relaxed font-light">
            {" "}
            {t("homeDesign.signUpAndADedicatedConciergeWill")}{" "}
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <Link
              to="/register"
              className="btn-primary guest-only !px-10 md:!px-14 !py-4 md:!py-5 !text-[13px] md:!text-sm md:!tracking-[0.2em]"
            >
              {t("homeDesign.joinUs")}{" "}
              <span aria-hidden="true" className="ml-2">
                {"→"}
              </span>
            </Link>
            <a
              href="mailto:support@finerhours.com"
              className="auth-only font-ui text-[13px] tracking-[0.14em] uppercase text-paper/85 hover:text-bronze-soft transition"
            >
              {t("homeDesign.hushGGmailCom")}
            </a>
            <p className="guest-only text-[11px] text-paper/55 tracking-wide font-ui">
              {t("homeDesign.freeToJoinPiplGdprCompliant")}
            </p>
          </div>
          <div className="guest-only mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-paper/70 font-ui text-[12px] tracking-[0.18em] uppercase">
            <div>{t("homeDesign.replyWithin15Min")}</div>
            <div>{t("homeDesign.noBookingFee")}</div>
            <div>{t("homeDesign.cancelUpTo7DaysOut")}</div>
          </div>
          <p className="auth-only mt-14 text-paper/70 text-[14px] md:text-[15px] font-light leading-relaxed max-w-xl mx-auto">
            <span className="font-ui text-[12px] tracking-[0.18em] uppercase text-paper/85">
              {t("homeDesign.thisIsOurOfficialEmail")}
            </span>
            <br /> {t("homeDesign.reachOutAnytimeWithQuestionsOrFeedback")}{" "}
          </p>
        </div>
      </section>
    </div>
  );
}
