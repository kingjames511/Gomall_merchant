import { useState } from "react";
import { useNavigate } from "react-router";
import { AuthShell } from "../components/auth/AuthShell";
import { AuthCard } from "../components/auth/AuthCard";
import { HeadingBlock } from "../components/auth/HeadingBlock";
import { Field } from "../components/auth/Field";
import { PrimaryButton } from "../components/auth/PrimaryButton";
import { BackLink } from "../components/auth/BackLink";
import { requestPasswordResetOtp } from "../lib/authApi";
import { saveReset } from "../lib/flowState";
import { firstError, validateEmail, type Errors } from "../lib/validation";

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    const next = validateEmail(email);
    setErrors(next);
    if (firstError(next)) return;

    setLoading(true);
    try {
      await requestPasswordResetOtp({ email: email.trim() });
      saveReset({ email: email.trim(), otp: "", mode: "reset" });
      navigate("/forgot-password/verify");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to send the code.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      panelWidth={700}
      panelOverlay={0.5}
      testimonialWash={0.8}
      activeDot={1}
      testimonial={{
        name: "Sarah Adeyemi",
        role: "Business Owner, Lagos",
        quote:
          "With GoMalL, we can showcase our products, manage orders, and connect with more customers all from one place.",
      }}
    >
      <AuthCard>
        <div className="flex w-[454px] max-w-full flex-col items-center gap-[45px]">
          <HeadingBlock
            heading="Forgot Password"
            sub="Enter the email you used to create your account so we can send you a code"
            tone="ink-alt"
            subSize={16}
            subWidth={376}
          />

          <form
            onSubmit={onSubmit}
            className="flex w-full flex-col items-start gap-[25px]"
            noValidate
          >
            <Field
              id="email"
              label="Email Address"
              labelSize={14}
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              error={errors.email}
              onChange={(e) => setEmail(e.target.value)}
              containerClassName="w-full"
            />
            <div className="flex w-full flex-col items-center gap-[24px]">
              <PrimaryButton type="submit" loading={loading}>
                Send Code
              </PrimaryButton>
              {formError && (
                <p className="text-[12px] leading-[1.45] text-required" role="alert">
                  {formError}
                </p>
              )}
              <BackLink to="/login" />
            </div>
          </form>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
