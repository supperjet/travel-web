import { describe, expect, it, vi } from "vitest";

import { beginGoogleAuth, getIdentity, signIn, signOut } from "./api";

describe("authentication API", () => {
  it("treats a 401 identity response as signed out", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ error: { code: "UNAUTHENTICATED", message: "Authentication required" } }, { status: 401 }));
    await expect(getIdentity()).resolves.toBeNull();
  });

  it("submits email login to Better Auth", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ user: {} }));
    await signIn("traveler@example.com", "password123");
    expect(fetchMock).toHaveBeenCalledWith("/api/auth/sign-in/email", expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ email: "traveler@example.com", password: "password123", rememberMe: true }),
    }));
  });

  it("submits logout as JSON so Better Auth accepts the request", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ success: true }));

    await signOut();

    expect(fetchMock).toHaveBeenCalledWith("/api/auth/sign-out", expect.objectContaining({
      method: "POST",
      body: JSON.stringify({}),
    }));
  });

});

describe("Google authorization", () => {
  it("returns the Google authorization URL and preserves the return destination", async () => {
    const url = "https://accounts.google.com/o/oauth2/v2/auth?state=example";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ url }));
    await expect(beginGoogleAuth("/trip")).resolves.toBe(url);
    const [endpoint, init] = fetchMock.mock.calls[0]!;
    expect(endpoint).toBe("/api/auth/sign-in/social");
    expect(JSON.parse(String(init?.body))).toMatchObject({ provider: "google", callbackURL: location.origin + "/trip" });
  });

  it("uses the signed-in account linking endpoint and rejects unexpected authorization hosts", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ url: "https://example.org/" }));
    await expect(beginGoogleAuth("/account", true)).rejects.toThrow("Invalid Google authorization URL");
    expect(fetchMock).toHaveBeenCalledWith("/api/auth/link-social", expect.anything());
    await expect(beginGoogleAuth("https://example.org/")).rejects.toThrow("Invalid callback origin");
  });
});
