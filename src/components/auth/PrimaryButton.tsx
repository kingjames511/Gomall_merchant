import type { ComponentProps } from "react";

interface PrimaryButtonProps extends ComponentProps<"button"> {
  loading?: boolean;
}

export function PrimaryButton({
  children,
  loading = false,
  disabled,
  className = "",
  ...button
}: PrimaryButtonProps) {
  return (
    <button
      {...button}
      disabled={disabled || loading}
      className={`flex w-full items-center justify-center gap-2 rounded-[8px] bg-primary px-6 py-4 text-[16px] leading-[1.45] font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
    >
      {loading && (
        <svg
          className="size-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
            className="opacity-25"
          />
          <path
            d="M12 2a10 10 0 0 1 10 10"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
