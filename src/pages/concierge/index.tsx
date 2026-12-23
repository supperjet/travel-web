import { images } from "../../assets";
import { Link } from "../../routing/navigation";
import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";

export function ConciergePage() {
  const { t } = useLanguage();
  return (
    <div className="concierge-design editorial-design">
      <section className="relative min-h-[78vh] flex items-center overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <img
            src={images.concierge.hero}
            alt={t("conciergeDesign.nightArrivalsCurbAtPudongAirportA")}
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 40%" }}
          />
        </div>
        <div
          className="absolute inset-0 hero-overlay"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(21, 20, 20, 0.55) 0%, rgba(21, 20, 20, 0.15) 30%, rgba(21, 20, 20, 0.15) 55%, rgba(21, 20, 20, 0.6) 100%)",
            backgroundPosition: "0% 0%",
            backgroundSize: "auto",
            backgroundRepeat: "repeat",
            backgroundOrigin: "padding-box",
            backgroundClip: "border-box",
            backgroundAttachment: "scroll",
            backgroundColor: "transparent",
            background:
              "linear-gradient(180deg, rgba(21, 20, 20, 0.55) 0%, rgba(21, 20, 20, 0.15) 30%, rgba(21, 20, 20, 0.15) 55%, rgba(21, 20, 20, 0.6) 100%)",
          }}
        />
        <div className="absolute inset-0 hero-text-scrim hidden md:block" />
        <div className="absolute inset-0 hero-text-scrim-mobile md:hidden" />
        <div className="relative w-full max-w-8xl mx-auto px-6 lg:px-10 pt-36 md:pt-44 pb-14 md:pb-20">
          <div className="max-w-4xl">
            <p className="eyebrow-light mb-5">
              {t("conciergeDesign.theConcierge")}
            </p>
            <h1 className="display-xl text-paper">
              <span className="block text-[clamp(1.35rem,2.6vw,2.1rem)] leading-[1.22] tracking-[-0.005em] text-paper/90">
                {" "}
                {t("conciergeDesign.theOneWhoCatchesYou")}{" "}
              </span>
              <span className="block mt-7 text-[clamp(2.5rem,6.5vw,5.8rem)] leading-[0.92] tracking-[-0.01em]">
                {" "}
                {t("conciergeDesign.whenYou")}{" "}
                <span className="script-italic text-bronze-soft font-normal">
                  {t("conciergeDesign.land")}
                </span>
              </span>
            </h1>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-paper/80 font-ui text-[11px] tracking-[0.18em] uppercase">
              <span className="flex items-center gap-2">
                <span className="text-bronze-soft">{"✓"}</span>{" "}
                {t("conciergeDesign.remoteConciergeIncludedFree")}
              </span>
              <span className="flex items-center gap-2">
                <span className="text-bronze-soft">{"✓"}</span>{" "}
                {t("conciergeDesign.onePersonStartToFinish")}
              </span>
              <span className="basis-full h-0" />
              <span className="flex items-center gap-2">
                <span className="text-bronze-soft">{"✓"}</span>{" "}
                {t("conciergeDesign.firstReplyWithin15Minutes")}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper-warm border-y border-line py-20 md:py-28">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="mb-12">
            <p className="eyebrow mb-4">
              {t("conciergeDesign.twoRolesCleanlySplit")}
            </p>
            <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink max-w-2xl">
              {" "}
              {t("conciergeDesign.yourCoordinator")}{" "}
              <span className="script-italic text-bronze font-normal">
                {t("conciergeDesign.behindTheScenes")}
              </span>
            </h2>
            <p className="mt-6 text-ink/80 text-[15px] md:text-base leading-relaxed max-w-2xl">
              {" "}
              {t("conciergeDesign.yourConciergeDoesNotWalkTheCity")}{" "}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div className="lg:col-span-6 role-col">
              <p className="eyebrow mb-3">
                {t("conciergeDesign.conciergeBehindTheScenes")}
              </p>
              <p className="text-ink text-[15px] md:text-[16px] leading-relaxed">
                {" "}
                {t(
                  "conciergeDesign.answersEverythingRemotelyAnyHourInFluent",
                )}{" "}
              </p>
              <ul className="mt-5 space-y-2 text-[13px] text-ink/75 font-ui">
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.landingGuidanceCheckInHelpRemotely")}
                </li>
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.remoteAnswersAnyHourInFluentEnglish")}
                </li>
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.coordinatesYouYourHostEndToEnd")}
                </li>
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.includedFreeWithEveryHostBooking")}
                </li>
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.paymentsChangesRefundsOnePersonToAsk")}
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6 role-col">
              <p className="eyebrow mb-3">
                {t("conciergeDesign.localHostWithYou")}
              </p>
              <p className="text-ink text-[15px] md:text-[16px] leading-relaxed">
                {" "}
                {t("conciergeDesign.thePersonWhoActuallyWalksTheCity")}{" "}
              </p>
              <ul className="mt-5 space-y-2 text-[13px] text-ink/75 font-ui">
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.walksTheCityWithYouOnThe")}
                </li>
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.eatsWalksExploresAlongsideYou")}
                </li>
                <li>
                  <span className="role-yes mr-1">{"✓"}</span>{" "}
                  {t("conciergeDesign.translatesInPersonAllDay")}
                </li>
                <li>
                  <span className="role-no mr-1">{"—"}</span>{" "}
                  {t("conciergeDesign.anythingMoneyOrSafetyStraightToYour")}
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10">
            <Link to="/companions" className="link-arrow">
              {t("conciergeDesign.meetTheLocalHosts")}{" "}
              <span className="a">{"→"}</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-ink text-paper py-20 md:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(246, 246, 242, 0.6) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-8xl mx-auto px-6 lg:px-10">
          <div className="max-w-8xl mx-auto px-6 lg:px-10">
            <div className="max-w-3xl mb-12">
              <p className="eyebrow-light mb-4">
                {t("conciergeDesign.firstContactAfterYouRegister")}
              </p>
              <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.9rem)] text-paper max-w-2xl">
                {" "}
                {t("conciergeDesign.register")}{" "}
                <span className="script-italic text-bronze-soft font-normal">
                  {t("conciergeDesign.andWeFindYou")}
                </span>
              </h2>
              <p className="mt-6 text-paper/75 text-[15px] md:text-base leading-relaxed max-w-2xl">
                {" "}
                {t("conciergeDesign.theMomentYouSignInYourConcierge")}{" "}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-7 mb-12">
              <article className="border-t border-bronze-soft/50 pt-6">
                <p className="eyebrow-light mb-3">
                  {t("conciergeDesign.01YouRegister")}
                </p>
                <h3 className="display-md text-xl text-paper mb-2">
                  {t("conciergeDesign.signUpLeaveYourChannel")}
                </h3>
                <p className="text-paper/70 text-sm leading-relaxed">
                  {t("conciergeDesign.anEmailAddressOrAnImHandle")}
                </p>
              </article>
              <article className="border-t border-bronze-soft/50 pt-6">
                <p className="eyebrow-light mb-3">
                  {t("conciergeDesign.02YourConciergeReachesOut")}
                </p>
                <h3 className="display-md text-xl text-paper mb-2">
                  {t("conciergeDesign.aMessageOnYourChannel")}
                </h3>
                <p className="text-paper/70 text-sm leading-relaxed">
                  {t(
                    "conciergeDesign.yourConciergeWritesFirstUsuallyWithinFifteen",
                  )}
                </p>
              </article>
              <article className="border-t border-bronze-soft/50 pt-6">
                <p className="eyebrow-light mb-3">
                  {t("conciergeDesign.03GuidedToOrder")}
                </p>
                <h3 className="display-md text-xl text-paper mb-2">
                  {t("conciergeDesign.bookingAndPaymentAssisted")}
                </h3>
                <p className="text-paper/70 text-sm leading-relaxed">
                  {t("conciergeDesign.yourHostAndYourStayYourConcierge")}
                </p>
              </article>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] tracking-[0.18em] uppercase font-ui text-paper/50 mr-2">
                {t("conciergeDesign.reachableOn")}
              </span>
              <span className="font-ui text-[11px] tracking-[0.16em] uppercase border border-white/15 px-4 py-2 rounded-full text-paper/75">
                {t("conciergeDesign.email")}
              </span>
              <span className="font-ui text-[11px] tracking-[0.16em] uppercase border border-white/15 px-4 py-2 rounded-full text-paper/75">
                {t("conciergeDesign.whatsapp")}
              </span>
              <span className="font-ui text-[11px] tracking-[0.16em] uppercase border border-white/15 px-4 py-2 rounded-full text-paper/75">
                {t("conciergeDesign.messenger")}
              </span>
              <span className="font-ui text-[11px] tracking-[0.16em] uppercase border border-white/15 px-4 py-2 rounded-full text-paper/75">
                {t("conciergeDesign.telegram")}
              </span>
              <span className="font-ui text-[11px] tracking-[0.16em] uppercase border border-white/15 px-4 py-2 rounded-full text-paper/75">
                {t("conciergeDesign.line")}
              </span>
              <span className="font-ui text-[11px] tracking-[0.16em] uppercase border border-white/15 px-4 py-2 rounded-full text-paper/75">
                {t("conciergeDesign.wechat")}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper py-20 md:py-28">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
            <div>
              <p className="eyebrow mb-4">
                {t("conciergeDesign.theConciergeStageByStage")}
              </p>
              <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink max-w-2xl">
                {" "}
                {t("conciergeDesign.wheelsDown")}{" "}
                <span className="script-italic text-bronze font-normal">
                  {t("conciergeDesign.toWheelsUp")}
                </span>
              </h2>
            </div>
            <p className="text-[11px] tracking-[0.18em] uppercase font-ui text-muted md:text-right max-w-xs md:pb-2 leading-relaxed">
              {" "}
              {t("conciergeDesign.oneConciergeFiveStages")}
              <br />
              {t("conciergeDesign.zeroLooseEnds")}{" "}
            </p>
          </div>
          <div>
            <div className="stage-row">
              <p className="stage-when">
                {t("conciergeDesign.01BeforeYouFly")}
              </p>
              <div>
                <h3 className="display-md text-xl md:text-2xl text-ink mb-3">
                  {t("conciergeDesign.everythingArrangedBeforeWheelsUp")}
                </h3>
                <p className="text-ink/80 text-[15px] leading-relaxed max-w-3xl">
                  {" "}
                  {t("conciergeDesign.youLeaveTheBasicsAndOneWay")}{" "}
                </p>
              </div>
            </div>
            <div className="stage-row">
              <p className="stage-when">{t("conciergeDesign.02LandingDay")}</p>
              <div>
                <h3 className="display-md text-xl md:text-2xl text-ink mb-3">
                  {t("conciergeDesign.reachedBeforeYouLand")}
                </h3>
                <p className="text-ink/80 text-[15px] leading-relaxed max-w-3xl">
                  {" "}
                  {t("conciergeDesign.theMomentYouTouchDownYourConcierge")}{" "}
                </p>
              </div>
            </div>
            <div className="stage-row">
              <p className="stage-when">
                {t("conciergeDesign.03DuringYourStay")}
              </p>
              <div>
                <h3 className="display-md text-xl md:text-2xl text-ink mb-3">
                  {t("conciergeDesign.oneLineAnyQuestionAnyHour")}
                </h3>
                <p className="text-ink/80 text-[15px] leading-relaxed max-w-3xl">
                  {" "}
                  {t(
                    "conciergeDesign.yourConciergeStaysRemotelyReachableForEverything",
                  )}{" "}
                </p>
              </div>
            </div>
            <div className="stage-row">
              <p className="stage-when">
                {t("conciergeDesign.04IfAnythingComesUp")}
              </p>
              <div>
                <h3 className="display-md text-xl md:text-2xl text-ink mb-3">
                  {t("conciergeDesign.problemsGetCaughtBeforeYouNotice")}
                </h3>
                <p className="text-ink/80 text-[15px] leading-relaxed max-w-3xl">
                  {" "}
                  {t("conciergeDesign.smallThingsAQueueAClosedGallery")}{" "}
                </p>
              </div>
            </div>
            <div className="stage-row">
              <p className="stage-when">
                {t("conciergeDesign.05WhenYouLeave")}
              </p>
              <div>
                <h3 className="display-md text-xl md:text-2xl text-ink mb-3">
                  {t("conciergeDesign.aProperGoodbyeAndANextTime")}
                </h3>
                <p className="text-ink/80 text-[15px] leading-relaxed max-w-3xl">
                  {" "}
                  {t("conciergeDesign.departureAndCheckOutAreHandledThe")}{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
