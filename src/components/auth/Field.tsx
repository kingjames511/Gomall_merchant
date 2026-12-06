import type { ComponentProps, ReactNode } from "react";

interface FieldProps extends ComponentProps<"input"> {
  label: string;
  error?: string;
  required?: boolean;
  /** Figma renders some labels at 16px (long business-info labels). */
  labelSize?: 14 | 16;
  containerClassName?: string;
  seamless?: boolean;
}

export function Field({
  label,
  error,
  required = false,
  labelSize = 14,
  containerClassName = "",
  seamless = false,
  ...input
}: FieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${containerClassName}`}>
      <label className="text-label" htmlFor={input.id}>
        <span
          className={`font-medium leading-[1.45] ${
            labelSize === 16 ? "text-[16px]" : "text-[14px]"
          }`}
        >
          {label}
        </span>
        {required && <span className="text-[14px] leading-[1.45] text-required">*</span>}
      </label>
      <input
        {...input}
        className={`h-11.25 w-full rounded-[7px] py-2 pr-2 pl-4 text-[12px] leading-normal text-label placeholder:text-placeholder focus:border-primary focus:ring-2 focus:ring-primary/15 ${
          seamless
            ? "border-0 bg-page"
            : `border bg-white ${error ? "border-required" : "border-field"}`
        }`}
      />
      {error && (
        <p className="text-[12px] leading-[1.45] text-required" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  error?: string;
  id: string;
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
  error,
  id,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[16px] leading-[1.45] font-medium text-label">
        {label}
        <span className="text-required">*</span>
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-11.25 w-full appearance-none rounded-[7px] py-2 pr-10 pl-4 text-[12px] leading-normal text-label focus:border-primary focus:ring-2 focus:ring-primary/15 ${
            error ? "border-required" : "border-select-field"
          } ${value ? "text-label" : "text-placeholder"}`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-label">
              {option}
            </option>
          ))}
        </select>
        <img
          src="/assets/icon-chevron-down.svg"
          alt=""
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
        />
      </div>
      {error && (
        <p className="text-[12px] leading-[1.45] text-required" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function FieldError({ children }: { children: ReactNode }) {
  return (
    <p className="text-[12px] leading-[1.45] text-required" role="alert">
      {children}
    </p>
  );
}
