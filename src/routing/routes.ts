export const pages = {
  home: { route: "/", document: "/index.html" },
  hosts: { route: "/companions", document: "/companions.html" },
  host: { route: "/companions/:companionId", document: "/companion.html" },
  hotels: { route: "/hotels/*", document: "/hotels.html" },
  concierge: { route: "/concierge", document: "/concierge.html" },
  cart: { route: "/trip", document: "/trip.html" },
  login: { route: "/login", document: "/login.html" },
  register: { route: "/register", document: "/register.html" },
  verifyEmail: { route: "/verify-email", document: "/verify-email.html" },
  account: { route: "/account", document: "/account.html" },
  orders: { route: "/orders", document: "/orders.html" },
  order: { route: "/orders/:orderId", document: "/order.html" },
  notFound: { route: "*", document: "/404.html" },
} as const;

export type PageName = keyof typeof pages;

