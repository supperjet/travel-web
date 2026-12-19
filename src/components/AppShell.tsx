import "./AppShell.less";
import { LanguageSelect } from "./LanguageSelect";
import { SiteFooter } from "./SiteFooter";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, CircleAlert, Menu, ShoppingBag, X } from "lucide-react";
import { Suspense, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Toaster } from "sonner";

import { useAuth } from "../auth/AuthProvider";
import { useBookingDraft } from "../booking/BookingDraftProvider";
import { useLanguage } from "../i18n/LanguageProvider";
import { useEntrance } from "../motion/useEntrance";
import { Link, NavLink, verifyEmailPath } from "../routing/navigation";
import { PageLoading } from "./PageLoading";

const primaryLinks = [
  { to: "/companions", label: "nav.host" },
  { to: "/hotels", label: "nav.hotel" },
  { to: "/concierge", label: "nav.concierge" },
] as const;

export function AppShell() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const isAuthPage = /^\/(login|register|verify-email)(\.html)?\/?$/.test(pathname);
  const { identity, logout } = useAuth();
  const { items } = useBookingDraft();
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutFailed, setLogoutFailed] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutFailed(false);
    try {
      await logout();
      setMenuOpen(false);
      navigate("/", {replace:true});
    } catch {
      setLogoutFailed(true);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const verificationTag = identity && !identity.user.emailVerified && !/^\/verify-email(?:\.html)?\/?$/.test(pathname)
    ? <Link className="email-status-tag" to={verifyEmailPath(pathname + search + hash)}>{t("otp.unverifiedTag")}</Link>
    : null;
  const sessionLinks = identity ? (
    <>
      <Link to="/orders">{t("nav.myService")}</Link>
      <Link to="/account">{t("nav.account")}</Link>
      <button type="button" disabled={isLoggingOut} onClick={handleLogout}>
        {t(isLoggingOut ? "nav.signingOut" : "nav.signOut")}
      </button>
      {logoutFailed && <span role="alert">{t("errors.signOutFailed")}</span>}
    </>
  ) : (
    <>
      <Link to="/login">{t("nav.signIn")}</Link>
      <Link className="nav-join" to="/register">
        {t("nav.joinUs")}
      </Link>
    </>
  );

  return (
    <div className="app-shell lv-shell">
      <a className="skip-link" href="#main-content">
        {t("nav.skipToContent")}
      </a>
      <header className="site-header lv-header">
        <div className="site-wrap lv-header-inner">
          <Link className="lv-brand" to="/" aria-label={t("brand.home")}>
            <span>{t("brand.name")}</span>
            <em>{t("brand.tagline")}</em>
          </Link>
          {isAuthPage ? (
            <div className="auth-header-actions">
              {verificationTag}
              <LanguageSelect />
              <Link to="/">← {t("nav.backHome")}</Link>
            </div>
          ) : (
            <>
              <nav className="lv-nav" aria-label={t("nav.mainNavigation")}>
                {primaryLinks.map(({ to, label }) => (
                  <NavLink key={to} to={to}>
                    {t(label)}
                  </NavLink>
                ))}
              </nav>
              <div className="lv-actions">
                {verificationTag}
                <Link
                  className="lv-cart"
                  to="/trip"
                  aria-label={t("nav.cartItemCount", { count: items.length })}
                >
                  <ShoppingBag size={19} aria-hidden="true" />
                  {items.length > 0 && (
                    <span aria-hidden="true">{items.length}</span>
                  )}
                </Link>
                <div className="lv-session">
                  {identity ? (
                    <>
                      <Link className="nav-service" to="/orders">
                        {t("nav.myService")}
                      </Link>
                      <details
                        className="lv-account-menu"
                        onBlur={(event) => {
                          if (
                            !event.currentTarget.contains(event.relatedTarget)
                          )
                            event.currentTarget.open = false;
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Escape") {
                            event.currentTarget.open = false;
                            event.currentTarget
                              .querySelector("summary")
                              ?.focus();
                          }
                        }}
                      >
                        <summary>
                          <span className="lv-account-avatar">
                            {identity.user.profile.firstName.slice(0, 1)}
                            {identity.user.profile.lastName.slice(0, 1)}
                          </span>
                          {identity.user.profile.lastName}
                        </summary>
                        <div className="lv-account-panel">
                          <small>{identity.user.email}</small>
                          {sessionLinks}
                        </div>
                      </details>
                    </>
                  ) : (
                    sessionLinks
                  )}
                </div>
                <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
                  <Dialog.Trigger
                    className="lv-menu-trigger"
                    aria-label={t("nav.openMenu")}
                  >
                    <Menu size={24} />
                  </Dialog.Trigger>
                  <Dialog.Portal>
                    <Dialog.Overlay className="lv-menu-overlay" />
                    <MobileMenu><div onClick={e => {if (e.target instanceof Element && e.target.closest("a")) setMenuOpen(false);}}>{sessionLinks}</div></MobileMenu>
                  </Dialog.Portal>
                </Dialog.Root>
              </div>
            </>
          )}
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Suspense
          fallback={<PageLoading />}
        >
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter
        member={Boolean(identity)}
        onLogout={handleLogout}
        loggingOut={isLoggingOut}
        logoutFailed={logoutFailed}
      />
      <Toaster
        position="top-center"
        icons={{ success: <Check size={18} />, error: <CircleAlert size={18} /> }}
        toastOptions={{
          unstyled: true,
          classNames: { toast: "site-toast", icon: "site-toast-icon", error: "site-toast-error" },
        }}
      />
    </div>
  );
}

function MobileMenu({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const panel = useRef<HTMLDivElement>(null);
  useEntrance(panel, "[data-menu-content]", "x");
  return (
    <Dialog.Content
      ref={panel}
      className="lv-menu"
      aria-describedby={undefined}
    >
      <div className="site-wrap lv-menu-head">
        <Dialog.Title className="lv-brand">{t("brand.name")}</Dialog.Title>
        <Dialog.Close aria-label={t("nav.closeMenu")}>
          <X size={25} />
        </Dialog.Close>
      </div>
      <div className="site-wrap" data-menu-content>
        <nav className="lv-menu-links" aria-label={t("nav.mainNavigation")}>
          {primaryLinks.map(({ to, label }) => (
            <Dialog.Close asChild key={to}>
              <NavLink to={to}>{t(label)}</NavLink>
            </Dialog.Close>
          ))}
          <Dialog.Close asChild>
            <NavLink to="/trip">{t("nav.cart")}</NavLink>
          </Dialog.Close>
        </nav>
        <div className="lv-menu-account">
          {children}
          <LanguageSelect />
        </div>
      </div>
    </Dialog.Content>
  );
}
