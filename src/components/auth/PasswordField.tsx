import { useState, type ComponentProps } from "react";

interface PasswordFieldProps extends Omit<ComponentProps<"input">, "type"> {
  label: string;
  error?: string;
  /** Renders Figma's red required marker; kept off the input so noValidate stays in charge. */
  required?: boolean;
  seamless?: boolean;
}

export function PasswordField({
  label,
  error,
  id,
  required = false,
  seamless = false,
  ...input
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.45] font-medium text-label">
        {label}
        {required && <span className="text-[14px] leading-[1.45] text-required">*</span>}
      </label>
      <div
        className={`flex h-11.25 items-center rounded-[7px] py-2 pr-2 pl-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 ${
          seamless
            ? "border-0 bg-page"
            : `border bg-white ${error ? "border-required" : "border-field"}`
        }`}
      >
        <input
          {...input}
          id={id}
          type={visible ? "text" : "password"}
          className="min-w-0 flex-1 bg-transparent text-[12px] leading-normal text-label outline-none placeholder:text-placeholder"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="ml-3 flex size-5 shrink-0 items-center justify-center"
        >
          <img
            src={visible ? "/assets/icon-eye.svg" : "/assets/icon-eye-slash.svg"}
            alt=""
            className="size-5"
          />
        </button>
      </div>
      {error && (
        <p className="text-[12px] leading-[1.45] text-required" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
