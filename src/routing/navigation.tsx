import { useEffect, type Ref } from "react";
import { Link as RouterLink, NavLink as RouterNavLink, type LinkProps, type NavLinkProps } from "react-router-dom";

export function Link(props: LinkProps & { ref?: Ref<HTMLAnchorElement> }) {
  return <RouterLink {...props} reloadDocument />;
}

export function NavLink(props: NavLinkProps) {
  return <RouterNavLink {...props} reloadDocument />;
}

export function Redirect({ to }: { to: string }) {
  useEffect(() => { window.location.replace(to); }, [to]);
  return null;
}

export function loginPath(destination: string) {
  return `/login?next=${encodeURIComponent(destination)}`;
}

export function afterLogin(search: string, fallback = "/account") {
  const next = new URLSearchParams(search).get("next");
  if (!next?.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  const base = "https://local.invalid";
  const url = new URL(next, base);
  if (url.origin !== base || /^\/(login|register)(\.html)?\/?$/i.test(url.pathname)) return fallback;
  return `${url.pathname}${url.search}${url.hash}`;
}
