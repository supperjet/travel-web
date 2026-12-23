import { images } from "../../assets";
import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";

export function HostIntroduction({ area }: { area: string }) {
  const { t } = useLanguage();
  return (
    <div className="companions-design editorial-design">
      <section className="relative min-h-[78vh] flex items-center overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <img
            src={images.hosts.hero}
            alt={t("companionsDesign.herAcrossTheTableTheFaceThat")}
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 30%" }}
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
        <div className="absolute top-0 inset-x-0 h-24" />
        <div className="relative w-full max-w-8xl mx-auto px-6 lg:px-10 pt-20 pb-14 md:pb-16">
          <div className="max-w-4xl">
            <p className="eyebrow-light mb-5">
              {t("home.localHosts")}{area && " · " + area}
            </p>
            <h1 className="display-xl text-paper">
              <span className="block text-[clamp(2.5rem,6.5vw,5.8rem)] leading-[0.92] tracking-[-0.01em]">
                {" "}
                {t("companionsDesign.never")}{" "}
                <span className="script-italic text-bronze-soft font-normal">
                  {t("companionsDesign.alone")}
                </span>
              </span>
            </h1>
            <h2
              className="display-md mt-7 text-paper/90 text-[clamp(1.35rem,2.6vw,2.1rem)] leading-[1.22] tracking-[-0.005em]"
              style={{ maxWidth: "44rem" }}
            >
              {" "}
              {t("companionsDesign.shanghaiIsBestEatenWalked")}
              <br /> {t("companionsDesign.andLingeredOverWithSomeone")}
              <br /> {t("companionsDesign.whoBelongsToIt")}{" "}
            </h2>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-paper/80 font-ui text-[11px] tracking-[0.18em] uppercase">
              <span className="flex items-center gap-2">
                <span className="text-bronze-soft">{"✓"}</span>{" "}
                {t("companionsDesign.vettedInPerson")}
              </span>
              <span className="flex items-center gap-2">
                <span className="text-bronze-soft">{"✓"}</span>{" "}
                {t("companionsDesign.insiderLocalKnowledge")}
              </span>
              <span className="basis-full h-0 hidden md:block" />
              <span className="flex items-center gap-2">
                <span className="text-bronze-soft">{"✓"}</span>{" "}
                {t("companionsDesign.experiencesBeyondTheGuidebook")}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f4f4f0] pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-4">
                {t("home.localHosts")}{area && " · " + area}
              </p>
              <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink max-w-xl">
                {" "}
                {t("companionsDesign.whoWalks")}{" "}
                <span className="script-italic text-bronze font-normal">
                  {t("companionsDesign.withYou")}
                </span>
              </h2>
            </div>
          </div>
          <div className="role-col">
            <p className="eyebrow mb-8">
              {t("companionsDesign.theCoreOfOurFullServiceWith")}
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/70 border border-line p-6 md:p-7 flex flex-col gap-3">
                <p className="text-bronze text-[12px] tracking-[0.16em] uppercase font-ui font-medium">
                  {t("companionsDesign.sights")}
                </p>
                <p className="text-ink text-[16px] md:text-[17px] font-medium leading-snug">
                  {t("companionsDesign.insiderRoutesToTheSights")}
                </p>
                <p className="text-ink/65 text-[13px] md:text-[14px] leading-relaxed">
                  {t("companionsDesign.skipTheQueuesSeeItLikeA")}
                </p>
              </div>
              <div className="bg-white/70 border border-line p-6 md:p-7 flex flex-col gap-3">
                <p className="text-bronze text-[12px] tracking-[0.16em] uppercase font-ui font-medium">
                  {t("companionsDesign.eats")}
                </p>
                <p className="text-ink text-[16px] md:text-[17px] font-medium leading-snug">
                  {t("companionsDesign.eatsOnlyLocalsKnow")}
                </p>
                <p className="text-ink/65 text-[13px] md:text-[14px] leading-relaxed">
                  {t("companionsDesign.fromStreetStallsToPrivateKitchensThe")}
                </p>
              </div>
              <div className="bg-white/70 border border-line p-6 md:p-7 flex flex-col gap-3">
                <p className="text-bronze text-[12px] tracking-[0.16em] uppercase font-ui font-medium">
                  {t("companionsDesign.nights")}
                </p>
                <p className="text-ink text-[16px] md:text-[17px] font-medium leading-snug">
                  {t("companionsDesign.theBestOfShanghaiNights")}
                </p>
                <p className="text-ink/65 text-[13px] md:text-[14px] leading-relaxed">
                  {t("companionsDesign.barsLivehousesHiddenLoungesWalkInLike")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ink pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="mb-10 md:mb-12">
            <p className="eyebrow-light text-bronze-soft mb-4">
              {t("companionsDesign.theMemories")}
            </p>
            <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.9rem)] text-paper">
              {t("companionsDesign.oneNight")}{" "}
              <span className="script-italic text-bronze-soft font-normal">
                {t("companionsDesign.threeFrames")}
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
            <figure
              className="lg:col-span-7 relative overflow-hidden border border-paper/10 bg-ink-soft group img-zoom"
              style={{ minHeight: "62vh" }}
            >
              <img
                src={images.hosts.bundNight}
                alt={t("companionsDesign.herOnTheBundAtNightGlancing")}
                className="absolute inset-0 w-full h-full object-cover tone-warm"
                style={{ objectPosition: "center 42%" }}
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(21, 20, 20, 0.05) 0%, rgba(21, 20, 20, 0.25) 55%, rgba(21, 20, 20, 0.88) 100%)",
                  backgroundPosition: "0% 0%",
                  backgroundSize: "auto",
                  backgroundRepeat: "repeat",
                  backgroundOrigin: "padding-box",
                  backgroundClip: "border-box",
                  backgroundAttachment: "scroll",
                  backgroundColor: "transparent",
                  background:
                    "linear-gradient(180deg, rgba(21, 20, 20, 0.05) 0%, rgba(21, 20, 20, 0.25) 55%, rgba(21, 20, 20, 0.88) 100%)",
                }}
              />
              <span className="absolute top-5 left-5 font-ui text-[11px] tracking-[0.22em] text-paper/70 bg-ink/40 backdrop-blur-sm px-3 py-1.5 border border-paper/15">
                {"19:47"}
              </span>
              <figcaption className="absolute bottom-0 inset-x-0 p-6 md:p-8 md:min-h-[15rem] flex flex-col justify-end">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="num-display text-2xl text-bronze-soft">
                    {"01"}
                  </span>
                  <span className="eyebrow-light text-paper/80">
                    {t("companionsDesign.exploring")}
                  </span>
                </div>
                <h3 className="display-md text-paper text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.06]">
                  {" "}
                  {t("companionsDesign.theCityLightsUp")}{" "}
                  <span className="script-italic text-bronze-soft font-normal">
                    {t("companionsDesign.whenSheTurns")}
                  </span>
                </h3>
                <p className="script-italic text-paper/60 text-[15px] mt-3">
                  {" "}
                  {t("companionsDesign.heyKeepUpSomeViewsYouKeep")}{" "}
                </p>
              </figcaption>
            </figure>
            <figure
              className="lg:col-span-5 relative overflow-hidden border border-paper/10 bg-ink-soft group img-zoom"
              style={{ minHeight: "62vh" }}
            >
              <img
                src={images.hosts.dinner}
                alt={t("companionsDesign.herInABlackEveningGownToasting")}
                className="absolute inset-0 w-full h-full object-cover tone-warm"
                style={{ objectPosition: "center 42%" }}
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(21, 20, 20, 0.05) 0%, rgba(21, 20, 20, 0.25) 55%, rgba(21, 20, 20, 0.88) 100%)",
                  backgroundPosition: "0% 0%",
                  backgroundSize: "auto",
                  backgroundRepeat: "repeat",
                  backgroundOrigin: "padding-box",
                  backgroundClip: "border-box",
                  backgroundAttachment: "scroll",
                  backgroundColor: "transparent",
                  background:
                    "linear-gradient(180deg, rgba(21, 20, 20, 0.05) 0%, rgba(21, 20, 20, 0.25) 55%, rgba(21, 20, 20, 0.88) 100%)",
                }}
              />
              <span className="absolute top-5 left-5 font-ui text-[11px] tracking-[0.22em] text-paper/70 bg-ink/40 backdrop-blur-sm px-3 py-1.5 border border-paper/15">
                {"21:15"}
              </span>
              <figcaption className="absolute bottom-0 inset-x-0 p-6 md:p-8 md:min-h-[15rem] flex flex-col justify-end">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="num-display text-2xl text-bronze-soft">
                    {"02"}
                  </span>
                  <span className="eyebrow-light text-paper/80">
                    {t("companionsDesign.eating")}
                  </span>
                </div>
                <h3 className="display-md text-paper text-[clamp(1.4rem,2.4vw,2.05rem)] leading-[1.08] whitespace-nowrap">
                  {" "}
                  {t("companionsDesign.theDinnerSheStill")}{" "}
                  <span className="script-italic text-bronze-soft font-normal">
                    {t("companionsDesign.mentions")}
                  </span>
                </h3>
                <p className="script-italic text-paper/60 text-[15px] mt-3">
                  {" "}
                  {t("companionsDesign.waitWasThatTheSecondBottleOr")}{" "}
                </p>
              </figcaption>
            </figure>
            <figure
              className="lg:col-span-12 relative overflow-hidden border border-paper/10 bg-ink-soft group img-zoom"
              style={{ minHeight: "48vh" }}
            >
              <img
                src={images.hosts.nightlife}
                alt={t("companionsDesign.herDancingInAPackedNightclubOne")}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "center 45%" }}
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(21, 20, 20, 0.05) 0%, rgba(21, 20, 20, 0.25) 55%, rgba(21, 20, 20, 0.88) 100%)",
                  backgroundPosition: "0% 0%",
                  backgroundSize: "auto",
                  backgroundRepeat: "repeat",
                  backgroundOrigin: "padding-box",
                  backgroundClip: "border-box",
                  backgroundAttachment: "scroll",
                  backgroundColor: "transparent",
                  background:
                    "linear-gradient(180deg, rgba(21, 20, 20, 0.05) 0%, rgba(21, 20, 20, 0.25) 55%, rgba(21, 20, 20, 0.88) 100%)",
                }}
              />
              <span className="absolute top-5 left-5 font-ui text-[11px] tracking-[0.22em] text-paper/70 bg-ink/40 backdrop-blur-sm px-3 py-1.5 border border-paper/15">
                {"23:58"}
              </span>
              <figcaption className="absolute bottom-0 inset-x-0 p-6 md:p-8 md:min-h-[15rem] flex flex-col justify-end max-w-2xl">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="num-display text-2xl text-bronze-soft">
                    {"03"}
                  </span>
                  <span className="eyebrow-light text-paper/80">
                    {t("companionsDesign.nightClub")}
                  </span>
                </div>
                <h3 className="display-md text-paper text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.06]">
                  {" "}
                  {t("companionsDesign.theLastDance")}{" "}
                  <span className="script-italic text-bronze-soft font-normal">
                    {t("companionsDesign.sheWouldnTLetEnd")}
                  </span>
                </h3>
                <p className="script-italic text-paper/65 text-[15px] md:text-[16px] mt-4 leading-relaxed">
                  {" "}
                  {t("companionsDesign.oneMoreSongSheSaidItWas")}{" "}
                </p>
              </figcaption>
            </figure>
          </div>
          <p className="mt-8 text-center font-ui text-[10px] tracking-[0.24em] uppercase text-paper/35">
            {" "}
            {t("companionsDesign.sameNightSameRollOfFilmStill")}{" "}
          </p>
        </div>
      </section>
    </div>
  );
}
