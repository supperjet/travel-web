import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../api/client";
import type { AuthIdentity } from "../../auth/types";
import { VerifyEmail } from "./VerifyEmail";

const { send, verify, refreshIdentity } = vi.hoisted(() => ({
  send: vi.fn(), verify: vi.fn(), refreshIdentity: vi.fn(),
}));
vi.mock("../../auth/api", () => ({ sendRegistrationCode: send, verifyRegistrationCode: verify }));
vi.mock("../../auth/AuthProvider", () => ({ useAuth: () => ({ refreshIdentity }) }));

const user: AuthIdentity["user"] = {
  id: "u1", email: "traveler@example.test", emailVerified: false, image: null, name: "Test",
  profile: {firstName:"Test",lastName:"User",imApp:"LINE",imId:"test",referralSource:null,
    termsAccepted:true,communicationsConsent:true,consentedAt:null},
};

describe("registration email verification", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.resetAllMocks();
  });
  it("sends on entry, accepts a leading zero and refreshes identity after verification", async () => {
    render(<VerifyEmail user={user} />);
    expect(await screen.findByRole("button", {name:/Resend in/})).toBeDisabled();
    expect(send).toHaveBeenCalledTimes(1);
    fireEvent.change(screen.getByLabelText("Verification code"), {target:{value:"012345"}});
    fireEvent.click(screen.getByRole("button", {name:"Verify email"}));
    await waitFor(() => expect(refreshIdentity).toHaveBeenCalledOnce());
    expect(verify).toHaveBeenCalledWith("012345");
  });
  it("allows retry after send failure and shows an expired code without completing verification", async () => {
    send.mockRejectedValueOnce(new ApiError(503,"EMAIL_SEND_FAILED","failed"));
    verify.mockRejectedValueOnce(new ApiError(400,"OTP_EXPIRED","expired"));
    render(<VerifyEmail user={user} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("couldn’t send");
    fireEvent.click(screen.getByRole("button", {name:"Resend code"}));
    await screen.findByRole("button", {name:/Resend in/});
    fireEvent.change(screen.getByLabelText("Verification code"), {target:{value:"123456"}});
    fireEvent.click(screen.getByRole("button", {name:"Verify email"}));
    expect(await screen.findByRole("alert")).toHaveTextContent("expired");
    expect(refreshIdentity).not.toHaveBeenCalled();
  });
});
