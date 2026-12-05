import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AuthShell } from "../components/auth/AuthShell";
import { AuthCard } from "../components/auth/AuthCard";
import { HeadingBlock } from "../components/auth/HeadingBlock";
import { PrimaryButton } from "../components/auth/PrimaryButton";
import { BackLink } from "../components/auth/BackLink";
import { OtpInput } from "../components/auth/OtpInput";
import {
  applyMerchant,
  requestPasswordResetOtp,
  resendSignupOtp,
  saveTokens,
  verifyUser,
} from "../lib/authApi";
import { loadReset, saveReset, clearReset, clearSignup } from "../lib/flowState";
import {
  firstError,
  RESEND_SECONDS,
  validateOtp,
  type Errors,
} from "../lib/validation";

function formatCountdown(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function VerifyCodePage({ mode }: { mode: "reset" | "signup" }) {
  const navigate = useNavigate();
  // Parsed once: re-reading sessionStorage per render would churn the effect deps.
  const [draft] = useState(() => loadReset());
  const email = draft?.email ?? "";

  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [resendState, setResendState] = useState<"idle" | "sending" | "error">("idle");

  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [seconds]);

  useEffect(() => {
    if (mode === "reset" && !draft) navigate("/forgot-password", { replace: true });
    if (mode === "signup" && !draft) navigate("/signup", { replace: true });
  }, [draft, mode, navigate]);

  async function onResend() {
    if (seconds > 0 || resendState === "sending") return;
    setResendState("sending");
    setFormError("");
    try {
      if (mode === "signup") await resendSignupOtp({ email });
      else await requestPasswordResetOtp({ email });
      setOtp("");
      setSeconds(RESEND_SECONDS);
      setResendState("idle");
    } catch (err) {
      setResendState("error");
      setFormError(err instanceof Error ? err.message : "Unable to resend the code.");
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    const next = validateOtp(otp);
    setErrors(next);
    if (firstError(next)) return;

    setLoading(true);
    try {
      if (mode === "reset") {
        saveReset({ ...draft!, otp });
        navigate("/forgot-password/reset");
        return;
      }

      const tokens = await verifyUser({ email, otp });
      saveTokens(tokens);
      // Best-effort merchant application — the account is already usable either way.
      if (draft?.businessName && draft?.contact) {
        try {
          await applyMerchant({
            store_name: draft.businessName,
            contact: draft.contact,
          });
        } catch {
          setFormError(
            "Your account is ready, but the merchant application could not be submitted.",
          );
        }
      }
      clearReset();
      clearSignup();
      navigate("/login", { replace: true });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Invalid verification code.");
    } finally {
      setLoading(false);
    }
  }

  const resendDisabled = seconds > 0 || resendState === "sending";

  return (
    <AuthShell
      panelWidth={700}
      panelOverlay={0.5}
      testimonialWash={0.8}
      activeDot={2}
      testimonial={{
        name: "David Okafor",
        role: "Business Owner, Lagos",
        quote:
          "GoMalL gives us everything we need to showcase our products, manage our store, and connect with customers. It has made selling online much simpler for our business.",
      }}
    >
      <AuthCard className="gap-[24px] px-[32px] pt-0 pb-[32px]">
        <img
          src="/assets/divider-otp.svg"
          alt=""
          className="absolute left-1/2 top-0 h-[1px] w-[696px] max-w-none -translate-x-1/2"
        />
        <form
          onSubmit={onSubmit}
          className="flex w-[454px] max-w-full flex-col items-center gap-[35px]"
          noValidate
        >
            <div className="flex w-full flex-col items-center gap-[35px]">
              <HeadingBlock
                heading="Check your Email"
                sub={`We’ve sent a code to ${email}`}
                tone="ink-alt"
                subSize={16}
                subWidth={376}
              />

              <div className="flex w-full flex-col items-center gap-[24px]">
                <OtpInput
                  value={otp}
                  onChange={(value) => {
                    setOtp(value);
                    setErrors({});
                  }}
                  error={errors.otp}
                  disabled={loading}
                />

                <div className="flex items-center gap-[8px]">
                  <button
                    type="button"
                    onClick={onResend}
                    disabled={resendDisabled}
                    className={`flex items-center gap-[4px] text-primary ${
                      resendDisabled ? "opacity-50" : "hover:underline"
                    }`}
                  >
                    <img src="/assets/icon-rotate-right.svg" alt="" className="size-5" />
                    <span className="font-viet text-[14px] leading-6 font-semibold">
                      Resend confirmation code
                    </span>
                  </button>
                  <span className="font-viet text-[14px] leading-6 text-muted">
                    {seconds > 0 ? `in ${formatCountdown(seconds)}` : "now"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-[24px]">
              <PrimaryButton type="submit" loading={loading}>
                Continue
              </PrimaryButton>
              {formError && (
                <p
                  className={`text-[12px] leading-[1.45] ${
                    resendState === "error" ? "text-required" : "text-brown"
                  }`}
                  role="alert"
                >
                  {formError}
                </p>
              )}
              <BackLink
                to={mode === "signup" ? "/signup/business-information" : "/forgot-password"}
              />
            </div>
          </form>
        </AuthCard>
    </AuthShell>
  );
}
