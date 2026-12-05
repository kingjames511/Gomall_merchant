import { useState } from "react";
import { Link } from "react-router";
import { AuthShell } from "../components/auth/AuthShell";
import { AuthCard } from "../components/auth/AuthCard";
import { HeadingBlock } from "../components/auth/HeadingBlock";
import { Field } from "../components/auth/Field";
import { PasswordField } from "../components/auth/PasswordField";
import { PrimaryButton } from "../components/auth/PrimaryButton";
import { login, saveTokens } from "../lib/authApi";
import { firstError, validateLogin, type Errors } from "../lib/validation";

export function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    const next = validateLogin({ identifier, password });
    setErrors(next);
    if (firstError(next)) return;

    setLoading(true);
    try {
      const tokens = await login({ email: identifier.trim(), password });
      saveTokens(tokens);
      // No merchant dashboard is in scope for this build, so login ends here.
      setSignedIn(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to log in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      panelWidth={700}
      panelOverlay={0.5}
      testimonialWash={0.6}
      testimonial={{
        name: "N.K. Collections",
        role: "GoMall Merchant",
        quote:
          "GoMalL has made it easier for us to manage our store, reach more customers, and keep up with our orders. It’s been a great way to grow our business online.",
      }}
    >
      <AuthCard>
        <div className="flex w-[454px] max-w-full flex-col items-center gap-[48px]">
          <HeadingBlock
            heading="Welcome Back!"
            sub="Log in to manage your store, products, and orders."
            emoji
            headingWidth={285}
            emojiLeft={287.25}
            emojiTop={5}
          />

          <form onSubmit={onSubmit} className="flex w-full flex-col gap-[25px]" noValidate>
            <div className="flex w-full flex-col gap-[16px]">
              <Field
                id="identifier"
                label="Phone No/Email Address"
                placeholder="Enter your phone no/email address"
                autoComplete="username"
                value={identifier}
                error={errors.identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />

              {/* Figma parks the forgot link on the password field's baseline grid. */}
              <div className="relative w-full" style={{ minHeight: 114.5 }}>
                <PasswordField
                  id="password"
                  label="Password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  error={errors.password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="absolute top-[94.5px] left-[261px] flex w-[193px] items-center gap-[4px] max-sm:top-auto max-sm:right-0 max-sm:left-auto max-sm:mt-3 max-sm:justify-end">
                  <span className="text-[14px] leading-[1.45] text-brown">
                    Forgot Password?
                  </span>
                  <Link
                    to="/forgot-password"
                    className="text-[14px] leading-[1.45] font-medium text-primary underline"
                  >
                    Click Here
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-[24px]">
              {signedIn ? (
                <p
                  className="w-full rounded-[7px] border border-primary/30 bg-primary/5 px-4 py-3 text-center text-[14px] leading-[1.45] text-primary"
                  role="status"
                >
                  You&apos;re logged in. Your merchant dashboard isn&apos;t part of this
                  build yet.
                </p>
              ) : (
                <PrimaryButton type="submit" loading={loading}>
                  Login
                </PrimaryButton>
              )}
              {formError && (
                <p className="text-[12px] leading-[1.45] text-required" role="alert">
                  {formError}
                </p>
              )}
              <div className="flex w-[342px] max-w-full items-center gap-[4px]">
                <p className="text-[14px] leading-[1.45] text-brown">
                  Don&apos;t have a merchant account?
                </p>
                <Link
                  to="/signup"
                  className="text-[14px] leading-[1.45] font-medium text-primary underline"
                >
                  Create an account
                </Link>
              </div>
            </div>
          </form>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
