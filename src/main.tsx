import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/jost";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";

import { images } from "./assets";
import { App } from "./App";
import { AuthProvider } from "./auth/AuthProvider";
import { BookingDraftProvider } from "./booking/BookingDraftProvider";
import { LanguageProvider } from "./i18n/LanguageProvider";
import "./styles/app.css";
import "./styles/editorial.less";

document.documentElement.style.setProperty("--hero-mist", `url("${images.home.mist}")`);
document.documentElement.style.setProperty("--catalog-hero", `url("${images.hosts.catalog}")`);

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: false } },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <BookingDraftProvider><App /></BookingDraftProvider>
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </LanguageProvider>
  </StrictMode>,
);
