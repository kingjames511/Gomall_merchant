import type { ReactNode } from "react";

interface AuthCardProps {
  children: ReactNode;
  /** Business Info uses 31px padding so the inner column is 509px wide. */
  padding?: 31 | 32;
  className?: string;
}

export function AuthCard({ children, padding = 32, className = "" }: AuthCardProps) {
  return (
    <div
      className={`relative mx-auto flex w-[573px] max-w-full flex-col items-center rounded-[10px] border border-line bg-white ${
        padding === 31 ? "p-[31px]" : "p-[32px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
