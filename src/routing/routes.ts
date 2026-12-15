export const pages = {
  home: { route: "/", document: "/index.html" },
  hosts: { route: "/companions", document: "/companions.html" },
  host: { route: "/companions/:companionId", document: "/companion.html" },
  hotels: { route: "/hotels/*", document: "/hotels.html" },
  concierge: { route: "/concierge", document: "/concierge.html" },
  cart: { route: "/trip", document: "/trip.html" },
  login: { route: "/login", document: "/login.html" },
  register: { route: "/register", document: "/register.html" },
  account: { route: "/account", document: "/account.html" },
  orders: { route: "/orders", document: "/orders.html" },
  order: { route: "/orders/:orderId", document: "/order.html" },
  notFound: { route: "*", document: "/404.html" },
} as const;

export type PageName = keyof typeof pages;

export function pageDocument(pathname: string): string | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (/^\/companions\/[^/]+$/.test(path)) return pages.host.document;
  if (/^\/orders\/[^/]+$/.test(path)) return pages.order.document;
  if (path.startsWith("/hotels/")) return pages.hotels.document;
  return Object.values(pages).find(({ route }) => route === path || (path === "/hotels" && route === pages.hotels.route))?.document;
}
