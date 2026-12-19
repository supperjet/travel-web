import { Link } from "../routing/navigation";
import { useLanguage } from "../i18n/LanguageProvider";
import { LanguageSelect } from "./LanguageSelect";

export function SiteFooter({ member, onLogout, loggingOut, logoutFailed }: { member: boolean; onLogout: () => void; loggingOut: boolean; logoutFailed: boolean }) {
  const { t } = useLanguage();
  return (
    <footer data-session={member ? "member" : "guest"} className="reference-footer bg-ink text-paper pt-20 pb-10 border-t border-white/10">
      <div className="max-w-8xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 mb-16">
          <div className="col-span-2 md:col-span-4">
            <Link to="/" className="flex items-baseline gap-3">
              <span className="font-display text-3xl text-paper">{t("footer.l")}</span>
              <span className="script-italic text-paper/70 text-base">{t("footer.yourLocalHostInChina")}</span>
            </Link>
            <p className="mt-5 text-paper/65 text-[14px] leading-relaxed max-w-xs">{t("footer.aWorryFreeBlockOf")}</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="w-9 h-9 inline-flex items-center justify-center border border-white/15   transition text-paper/80" role="img" aria-label={t("footer.instagram")}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <span className="w-9 h-9 inline-flex items-center justify-center border border-white/15   transition text-paper/80" role="img" aria-label={t("footer.x")}><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h3l-7 8 8 12h-6l-5-7-6 7H2l8-9L2 2h6l4 6z" /></svg></span>
              <span className="w-9 h-9 inline-flex items-center justify-center border border-white/15   transition text-paper/80" role="img" aria-label={t("footer.wechat")}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="9" cy="10" r="6" />
                  <circle cx="16" cy="15" r="5" />
                </svg>
              </span>
            </div>
          </div>
          <div className="col-span-1 md:col-span-2">
            <h4 className="eyebrow-light text-paper/55 mb-5">{t("footer.service")}</h4>
            <ul className="space-y-3 text-[14px] text-paper/80 font-light">
              <li><Link to="/hotels" className="hover:text-bronze-soft transition">{t("footer.hotel")}</Link></li>
              <li><Link to="/companions" className="hover:text-bronze-soft transition">{t("footer.host")}</Link></li>
              <li><Link to="/#my-service" className="hover:text-bronze-soft transition">{t("footer.myService")}</Link></li>
              <li><span className=" transition">{t("footer.membership")}</span></li>
              <li><span className=" transition">{t("footer.giftATrip")}</span></li>
            </ul>
          </div>
          <div className="col-span-1 md:col-span-2" id="account">
            <h4 className="eyebrow-light text-paper/55 mb-5">{t("footer.account")}</h4>
            <ul className="space-y-3 text-[14px] text-paper/80 font-light">
              <li className="auth-only"><Link to="/account" className="hover:text-bronze-soft transition">{t("footer.personalInfo")}</Link></li>
              <li className="auth-only"><Link to="/orders" className="hover:text-bronze-soft transition">{t("footer.myTrips")}</Link></li>
              <li className="auth-only"><Link to="/concierge" className="hover:text-bronze-soft transition">{t("footer.messages")}</Link></li>
              <li><Link to="/orders" className="hover:text-bronze-soft transition">{t("footer.cancelReschedule")}</Link></li>
              <li className="guest-only"><Link to="/login" className="hover:text-bronze-soft transition">{t("footer.signIn")}</Link></li>
              <li className="auth-only"><button type="button" onClick={onLogout} disabled={loggingOut} className="hover:text-bronze-soft transition">{t("footer.signOut")}</button></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2" id="help">
            <h4 className="eyebrow-light text-paper/55 mb-5">{t("footer.help")}</h4>
            <ul className="space-y-3 text-[14px] text-paper/80 font-light">
              <li><Link to="/companions#about-your-day" className="hover:text-bronze-soft transition">{t("footer.faq")}</Link></li>
              <li><Link to="/orders" className="hover:text-bronze-soft transition">{t("footer.cancellation")}</Link></li>
              <li><Link to="/trip" className="hover:text-bronze-soft transition">{t("footer.paymentVisa")}</Link></li>
              <li><span className=" transition">{t("footer.privacy")}</span></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2">
            <h4 className="eyebrow-light text-paper/55 mb-5">{t("footer.contact")}</h4>
            <ul className="space-y-3 text-[14px] text-paper/80 font-light">
              <li><a href="mailto:support@finerhours.com">{t("footer.hushGGmailCom")}</a></li>
              <li className="text-paper/60 text-[13px] mt-1">{t("footer.replyWithin15Min")}</li>
            </ul>
            <h5 className="eyebrow-light text-paper/55 mt-8 mb-3">{t("footer.company")}</h5>
            <ul className="space-y-3 text-[14px] text-paper/80 font-light">
              <li><Link to="/#what-is" className="hover:text-bronze-soft transition">{t("footer.about")}</Link></li>
              <li><span className=" transition">{t("footer.press")}</span></li>
              <li><span className=" transition">{t("footer.careers")}</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[12px] text-paper/55 font-ui tracking-wide">
          <p>{t("footer.2026LTravelCoA")}</p>
          <div className="flex flex-wrap items-center gap-5">
            <LanguageSelect />
            <span className="text-paper/30">{"·"}</span>
            <span className=" transition">{t("footer.usd")}</span>
            <span className="text-paper/30">{"·"}</span>
            <span className=" transition">{t("footer.privacy")}</span>
            <span className="text-paper/30">{"·"}</span>
            <span className=" transition">{t("footer.terms")}</span>
          </div>
        </div>
      </div>
      {logoutFailed && <p role="alert">{t("errors.signOutFailed")}</p>}
    </footer>
  );
}
