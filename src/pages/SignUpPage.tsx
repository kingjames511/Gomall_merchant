import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthShell } from "../components/auth/AuthShell";
import { AuthCard } from "../components/auth/AuthCard";
import { HeadingBlock } from "../components/auth/HeadingBlock";
import { Field } from "../components/auth/Field";
import { PasswordField } from "../components/auth/PasswordField";
import { PrimaryButton } from "../components/auth/PrimaryButton";
import { Stepper } from "../components/auth/Stepper";
import { saveSignup } from "../lib/flowState";
import { firstError, validateSignUp, type Errors } from "../lib/validation";

const STEPS = [
  { label: "Create Merchant Account" },
  { label: "Business Information" },
  { label: "Bank Informtation" },
];

export function SignUpPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  function set(key: keyof typeof values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
    };
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validateSignUp(values);
    setErrors(next);
    if (firstError(next)) return;

    saveSignup({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      password: values.password,
    });
    navigate("/signup/business-information");
  }

  return (
    <AuthShell
      panelWidth={668}
      panelOverlay={0.6}
      testimonialWash={0.5}
      brand={{
        heading: "Start Selling With GoMalL",
        sub: "Create your merchant account, showcase your products, and reach more customers through GoMall.",
      }}
      testimonial={{
        name: "N.K. Collections",
        role: "GoMall Merchant",
        quote:
          "GoMalL has made it easier for us to manage our store, reach more customers, and keep up with our orders. It’s been a great way to grow our business online.",
      }}
    >
      <div className="flex w-full flex-col items-center gap-[32px]">
        <HeadingBlock
          heading="Welcome to GoMalL"
          sub="Create your merchant account and start selling your products to customers."
          emoji
          headingWidth={361}
          emojiLeft={366.22}
          emojiTop={2}
          subWidth={516}
        />

        <Stepper steps={STEPS} current={1} />

        <AuthCard>
          <form
            onSubmit={onSubmit}
            className="flex w-[454px] max-w-full flex-col gap-[25px]"
            noValidate
          >
            <div className="flex flex-col gap-[16px]">
              <Field
                id="firstName"
                label="First Name"
                required
                placeholder="Enter your first name"
                autoComplete="given-name"
                value={values.firstName}
                error={errors.firstName}
                onChange={set("firstName")}
              />
              <Field
                id="lastName"
                label="Last Name"
                required
                placeholder="Enter your last name"
                autoComplete="family-name"
                value={values.lastName}
                error={errors.lastName}
                onChange={set("lastName")}
              />
              <Field
                id="email"
                label="Email Address"
                required
                labelSize={16}
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={values.email}
                error={errors.email}
                onChange={set("email")}
              />
              <Field
                id="phone"
                label="Phone Number"
                required
                labelSize={16}
                type="tel"
                placeholder="Enter your phone number"
                autoComplete="tel"
                value={values.phone}
                error={errors.phone}
                onChange={set("phone")}
              />
              <PasswordField
                id="password"
                label="Password"
                required
                placeholder="Enter your password"
                autoComplete="new-password"
                value={values.password}
                error={errors.password}
                onChange={set("password")}
              />
              <PasswordField
                id="confirmPassword"
                label="Confirm Password"
                required
                placeholder="Enter your password"
                autoComplete="new-password"
                value={values.confirmPassword}
                error={errors.confirmPassword}
                onChange={set("confirmPassword")}
              />
            </div>

            <div className="flex w-full flex-col items-center gap-[26px]">
              <PrimaryButton type="submit">Continue</PrimaryButton>
              <div className="flex w-[240px] max-w-full items-center gap-[4px]">
                <p className="text-[14px] leading-[1.45] text-brown">
                  Already have an account?
                </p>
                <Link
                  to="/login"
                  className="text-[14px] leading-[1.45] font-medium text-primary underline"
                >
                  Login
                </Link>
              </div>
            </div>
          </form>
        </AuthCard>
      </div>
    </AuthShell>
  );
}
