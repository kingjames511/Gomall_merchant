import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthShell } from "../components/auth/AuthShell";
import { AuthCard } from "../components/auth/AuthCard";
import { HeadingBlock } from "../components/auth/HeadingBlock";
import { Field, SelectField } from "../components/auth/Field";
import { PrimaryButton } from "../components/auth/PrimaryButton";
import { Stepper } from "../components/auth/Stepper";
import { BackLink } from "../components/auth/BackLink";
import { UploadField } from "../components/auth/UploadField";
import { createUser } from "../lib/authApi";
import { loadSignup, saveReset, clearSignup } from "../lib/flowState";
import { firstError, validateBusinessInfo, type Errors } from "../lib/validation";

const STEPS = [
  { label: "Create Merchant Account" },
  { label: "Business Information" },
  { label: "Bank Informtation" },
];

const UPLOADS = [
  { key: "storePhoto", label: "Upload Store Photo" },
  { key: "ninPhoto", label: "Upload NIN Photo" },
  {
    key: "proofOfAddress",
    label: "Upload Proof of address (Utility Bill that validate the house address)",
  },
  { key: "brandLogo", label: "Upload Brand Logo" },
  { key: "cacDocument", label: "Upload Full CAC Document including status report" },
  { key: "ownerPhoto", label: "Business Owner Photo" },
] as const;

const STORE_TYPES = [
  "Fashion & Apparel",
  "Electronics",
  "Home & Kitchen",
  "Beauty & Personal Care",
  "Food & Groceries",
  "Health & Wellness",
  "Sports & Outdoors",
  "Books & Stationery",
  "Other",
];

type UploadKey = (typeof UPLOADS)[number]["key"];

export function BusinessInformationPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    businessName: "",
    cacNumber: "",
    storeType: "",
    storeAddress: "",
  });
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  function set(key: keyof typeof values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
    };
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");

    const next = validateBusinessInfo({ ...values, files });
    setErrors(next);
    if (firstError(next)) return;

    const draft = loadSignup();
    if (!draft?.email) {
      setFormError("Your session expired. Please start the sign-up again.");
      return;
    }

    setLoading(true);
    try {
      await createUser({
        email: draft.email,
        password: draft.password,
        first_name: draft.firstName,
        last_name: draft.lastName,
        phone: draft.phone,
        address: values.storeAddress.trim(),
      });
      // Drop the signup draft so it cannot be reused; the OTP screen only needs
      // the email plus the merchant fields carried in the reset draft.
      clearSignup();
      saveReset({
        email: draft.email,
        otp: "",
        mode: "signup",
        businessName: values.businessName.trim(),
        contact: draft.phone,
      });
      navigate("/signup/verify");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to create your account.");
    } finally {
      setLoading(false);
    }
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
      <div className="mx-auto flex w-full max-w-[704px] flex-col items-center gap-[32px]">
        <div className="w-full max-w-[573px] px-[31px]">
          <BackLink to="/signup" size={18} />
        </div>

        <HeadingBlock
          heading="Tell Us About Your Business"
          sub="Provide your business details so we can set up your store."
          headingWidth={516}
          subWidth={516}
        />

        <Stepper steps={STEPS} current={2} />

        <AuthCard padding={31}>
          <form
            onSubmit={onSubmit}
            className="flex w-[509px] max-w-full flex-col gap-[25px]"
            noValidate
          >
            <div className="flex flex-col gap-[25px]">
              <Field
                id="businessName"
                label="Business Name"
                placeholder="Enter your business name"
                value={values.businessName}
                error={errors.businessName}
                onChange={set("businessName")}
              />
              <Field
                id="cacNumber"
                label="CAC Registration Number"
                placeholder="Enter your cac number"
                value={values.cacNumber}
                error={errors.cacNumber}
                onChange={set("cacNumber")}
              />
              <SelectField
                id="storeType"
                label="Choose Your Store Type"
                value={values.storeType}
                onChange={(value) => setValues((prev) => ({ ...prev, storeType: value }))}
                options={STORE_TYPES}
                error={errors.storeType}
              />
              <Field
                id="storeAddress"
                label="Store Address"
                labelSize={16}
                placeholder="Enter your address"
                value={values.storeAddress}
                error={errors.storeAddress}
                onChange={set("storeAddress")}
              />

              {UPLOADS.map(({ key, label }) => (
                <UploadField
                  key={key}
                  label={label}
                  file={files[key] ?? null}
                  onFile={(file) => setFiles((prev) => ({ ...prev, [key]: file }))}
                  error={errors[key as UploadKey]}
                />
              ))}
            </div>

            <div className="flex w-full flex-col items-center gap-[26px]">
              <PrimaryButton type="submit" loading={loading}>
                Continue
              </PrimaryButton>
              {formError && (
                <p className="text-[12px] leading-[1.45] text-required" role="alert">
                  {formError}
                </p>
              )}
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
