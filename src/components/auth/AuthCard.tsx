import type { ReactNode } from "react";

interface AuthCardProps {
  children: ReactNode;
  /** Business Info uses 31px padding so the inner column is 509px wide. */
  padding?: 31 | 32;
  seamless?: boolean;
  className?: string;
}

export function AuthCard({ children, padding = 32, seamless = false, className = "" }: AuthCardProps) {
  return (
    <div
      className={`relative mx-auto flex w-143.25 max-w-full flex-col items-center ${
        seamless
          ? "rounded-none border-0 bg-page shadow-none"
          : "rounded-[10px] border border-line bg-white"
      } ${
        padding === 31 ? "p-4 sm:p-7.75" : "p-4 sm:p-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}
