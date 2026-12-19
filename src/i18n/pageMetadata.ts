import type { PageName } from "../routing/routes";
import { translate, type Language, type MessageKey } from "./messages";

const pageMetadata = {
  home: { title: "brand.tagline", description: "meta.home.description" },
  hosts: { title: "companions.meetTheHosts", description: "meta.hosts.description" },
  host: { title: "companion.hostProfile", description: "meta.host.description" },
  hotels: { title: "nav.hotels", description: "meta.hotels.description" },
  concierge: { title: "nav.concierge", description: "meta.concierge.description" },
  cart: { title: "nav.cart", description: "meta.cart.description" },
  login: { title: "nav.signIn", description: "meta.login.description" },
  verifyEmail: { title: "otp.title", description: "otp.dialogDescription" },
  register: { title: "nav.joinUs", description: "meta.register.description" },
  account: { title: "nav.account", description: "meta.account.description" },
  orders: { title: "nav.myService", description: "meta.orders.description" },
  order: { title: "order.orderDetails", description: "meta.order.description" },
  notFound: { title: "common.pageNotFound", description: "meta.notFound.description" },
} satisfies Record<PageName, { title: MessageKey; description: MessageKey }>;

export function localizedMetadata(language: Language, page: PageName) {
  const { title, description } = pageMetadata[page];
  return {
    title: `${translate(language, title)} | ${translate(language, "brand.name")}`,
    description: translate(language, description),
  };
}
