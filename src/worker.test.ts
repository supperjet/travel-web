import { describe, expect, it, vi } from "vitest";

import { handleRequest, isApiPath, type WorkerEnv } from "./worker";

function createEnv(): { env: WorkerEnv; api: ReturnType<typeof vi.fn>; assets: ReturnType<typeof vi.fn> } {
  const api = vi.fn().mockResolvedValue(new Response("api"));
  const assets = vi.fn().mockResolvedValue(new Response("assets"));
  return { env: { API: { fetch: api }, ASSETS: { fetch: assets } }, api, assets };
}

describe("Cloudflare web worker", () => {
  it.each(["/api/auth/session", "/v1/hotels", "/health", "/ready"])("forwards %s to travel-api", async (pathname) => {
    const { env, api, assets } = createEnv();
    const request = new Request(`https://travel-web.test${pathname}`);

    await expect(handleRequest(request, env)).resolves.toHaveProperty("status", 200);
    expect(api).toHaveBeenCalledWith(request);
    expect(assets).not.toHaveBeenCalled();
  });

  it("serves application assets for non-API routes", async () => {
    const { env, api, assets } = createEnv();
    const request = new Request("https://travel-web.test/images/web/shanghai-hero.webp");

    await handleRequest(request, env);
    expect(assets).toHaveBeenCalledWith(request);
    expect(api).not.toHaveBeenCalled();
    expect(isApiPath("/apiary")).toBe(false);
  });

  it.each([
    ["/", "/index.html"],
    ["/companions?language=en", "/index.html?language=en"],
    ["/companions/mei-lin", "/index.html"],
    ["/orders/order-1", "/index.html"],
    ["/hotels/example", "/index.html"],
    ["/companion.html?id=mei-lin", "/index.html?id=mei-lin"],
    ["/verify-email?next=/trip", "/index.html?next=/trip"],
  ])("serves a page document for %s", async (path, document) => {
    const { env, api, assets } = createEnv();
    await handleRequest(new Request(`https://travel-web.test${path}`), env);
    expect(assets).toHaveBeenCalledWith(expect.objectContaining({ url: `https://travel-web.test${document}` }));
    expect(api).not.toHaveBeenCalled();
  });
});
