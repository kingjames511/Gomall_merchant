import { useState } from "react";
import { useNavigate } from "react-router";
import { AuthShell } from "../components/auth/AuthShell";
import { AuthCard } from "../components/auth/AuthCard";
import { HeadingBlock } from "../components/auth/HeadingBlock";
import { PasswordField } from "../components/auth/PasswordField";
import { PrimaryButton } from "../components/auth/PrimaryButton";
import { BackLink } from "../components/auth/BackLink";
import { SuccessModal } from "../components/auth/SuccessModal";
import { resetPassword } from "../lib/authApi";
import { loadReset, clearReset } from "../lib/flowState";
import { firstError, validateNewPassword, type Errors } from "../lib/validation";

export function NewPasswordPage() {
  const navigate = useNavigate();
  const draft = loadReset();

  const [values, setValues] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    const next = validateNewPassword(values);
    setErrors(next);
    if (firstError(next)) return;

    if (!draft?.email || !draft.otp) {
      setFormError("Your session expired. Please request a new code.");
      return;
    }

    setLoading(true);
    try {
      await resetPassword({
        email: draft.email,
        otp: draft.otp,
        new_password: values.password,
      });
      clearReset();
      setDone(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to reset your password.");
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
        <form
          onSubmit={onSubmit}
          className="flex w-[454px] max-w-full flex-col items-start gap-[35px]"
          noValidate
        >
          <div className="flex w-full flex-col items-center gap-[35px]">
            <HeadingBlock
              heading="Create New Password"
              sub="Enter your details to create a new password"
              tone="ink-alt"
              subSize={14}
            />

            <div className="flex w-full flex-col items-center gap-[24px]">
              <PasswordField
                id="newPassword"
                label="New Password"
                placeholder="Enter your password"
                autoComplete="new-password"
                value={values.password}
                error={errors.password}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, password: e.target.value }))
                }
              />
              <PasswordField
                id="confirmPassword"
                label="Confirm Password"
                placeholder="Enter your password"
                autoComplete="new-password"
                value={values.confirmPassword}
                error={errors.confirmPassword}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, confirmPassword: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="flex w-full flex-col items-center gap-[24px]">
            <PrimaryButton type="submit" loading={loading}>
              Create Password
            </PrimaryButton>
            {formError && (
              <p className="text-[12px] leading-[1.45] text-required" role="alert">
                {formError}
              </p>
            )}
            <BackLink to="/forgot-password/verify" />
          </div>
        </form>
      </AuthCard>

      {done && (
        <SuccessModal
          heading="Password Reset Successful"
          body="Your password has been reset successfully. Log in with your new password to continue."
          actionLabel="Login"
          onAction={() => navigate("/login", { replace: true })}
        />
      )}
    </AuthShell>
  );
}
