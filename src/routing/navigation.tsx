import { Navigate } from "react-router-dom";
export { Link, NavLink } from "react-router-dom";

export function Redirect({ to }: { to: string }) {
  return <Navigate to={to} replace />;
}

export function verifyEmailPath(next: string) {
  return "/verify-email?next=" + encodeURIComponent(next);
}

export function loginPath(destination: string) {
  return `/login?next=${encodeURIComponent(destination)}`;
}

export function afterLogin(search: string, fallback = "/account") {
  const next = new URLSearchParams(search).get("next");
  if (!next?.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  const base = "https://local.invalid";
  const url = new URL(next, base);
  if (url.origin !== base || /^\/(login|register|verify-email)(\.html)?\/?$/i.test(url.pathname)) return fallback;
  return `${url.pathname}${url.search}${url.hash}`;
}
