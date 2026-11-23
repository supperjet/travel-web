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
  return isApiPath(new URL(request.url).pathname)
    ? env.API.fetch(request)
    : env.ASSETS.fetch(request);
}

export default {
  fetch: handleRequest,
};
