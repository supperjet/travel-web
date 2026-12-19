import { pages } from "./routing/routes";

export interface FetchBinding {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv {
  API: FetchBinding;
  ASSETS: FetchBinding;
}

export function isApiPath(pathname: string): boolean {
  return pathname === "/api" || pathname.startsWith("/api/")
    || pathname === "/v1" || pathname.startsWith("/v1/")
    || pathname === "/health" || pathname === "/ready";
}

export async function handleRequest(request: Request, env: WorkerEnv): Promise<Response> {
  const url = new URL(request.url);
  if (isApiPath(url.pathname)) return env.API.fetch(request);

  const navigation = request.method === "GET" || request.method === "HEAD";
  const legacy = Object.values(pages).some(page => page.document === url.pathname);
  if (!navigation || (!legacy && /\.[^/]+$/.test(url.pathname))) return env.ASSETS.fetch(request);

  url.pathname = "/index.html";
  return env.ASSETS.fetch(new Request(url, request));
}

export default {
  fetch: handleRequest,
};
