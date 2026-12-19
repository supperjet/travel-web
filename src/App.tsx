import { Fragment, lazy, useEffect, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import { RequireAuth } from "./auth/RequireAuth";
import { AppShell } from "./components/AppShell";
import { useLanguage } from "./i18n/LanguageProvider";
import { localizedMetadata } from "./i18n/pageMetadata";
import { pages, type PageName } from "./routing/routes";

const HomePage = lazy(() =>
  import("./pages/home").then((module) => ({ default: module.HomePage })),
);
const LoginPage = lazy(() =>
  import("./pages/login").then((module) => ({ default: module.LoginPage })),
);
const RegisterPage = lazy(() =>
  import("./pages/register").then((module) => ({
    default: module.RegisterPage,
  })),
);
const VerifyEmailPage = lazy(() =>
  import("./pages/verify-email").then(module => ({ default: module.VerifyEmailPage })),
);
const AccountPage = lazy(() =>
  import("./pages/account").then((module) => ({ default: module.AccountPage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/not-found").then((module) => ({
    default: module.NotFoundPage,
  })),
);
const CompanionListPage = lazy(() =>
  import("./pages/companions").then((module) => ({
    default: module.CompanionListPage,
  })),
);
const CompanionDetailPage = lazy(() =>
  import("./pages/companion").then((module) => ({
    default: module.CompanionDetailPage,
  })),
);
const TripDraftPage = lazy(() =>
  import("./pages/trip").then((module) => ({ default: module.TripDraftPage })),
);
const OrderListPage = lazy(() =>
  import("./pages/orders").then((module) => ({
    default: module.OrderListPage,
  })),
);
const OrderDetailPage = lazy(() =>
  import("./pages/order").then((module) => ({
    default: module.OrderDetailPage,
  })),
);
const ConciergePage = lazy(() =>
  import("./pages/concierge").then((module) => ({
    default: module.ConciergePage,
  })),
);
const HotelPreviewPage = lazy(() =>
  import("./pages/hotels").then((module) => ({
    default: module.HotelPreviewPage,
  })),
);

function Screen({ name, children }: { name: PageName; children: ReactNode }) {
  const { pathname, search, hash } = useLocation();
  const { language } = useLanguage();
  useEffect(() => {
    const metadata = localizedMetadata(language, name);
    document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metadata.description);
  }, [language, name]);
  useEffect(() => {
    const anchor = hash.slice(1);
    if (anchor)
      document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return <Fragment key={pathname + (name === "host" || name === "order" ? search : "")}>{children}</Fragment>;
}

function pageRoutes(name: PageName, page: ReactNode) {
  const { route, document } = pages[name];
  return [route, document].map((path) => (
    <Route
      key={path}
      path={path}
      element={<Screen name={name}>{page}</Screen>}
    />
  ));
}

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {pageRoutes("home", <HomePage />)}
        {pageRoutes("hosts", <CompanionListPage />)}
        {pageRoutes("host", <CompanionDetailPage />)}
        {pageRoutes("hotels", <HotelPreviewPage />)}
        {pageRoutes("concierge", <ConciergePage />)}
        {pageRoutes("cart", <TripDraftPage />)}
        {pageRoutes("login", <LoginPage />)}
        {pageRoutes("register", <RegisterPage />)}
        <Route element={<RequireAuth />}>
          {pageRoutes("verifyEmail", <VerifyEmailPage />)}
          {pageRoutes("account", <AccountPage />)}
          {pageRoutes("orders", <OrderListPage />)}
          {pageRoutes("order", <OrderDetailPage />)}
        </Route>
        {pageRoutes("notFound", <NotFoundPage />)}
      </Route>
    </Routes>
  );
}
