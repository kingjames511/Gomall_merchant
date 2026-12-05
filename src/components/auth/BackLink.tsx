import { Link } from "react-router";

interface BackLinkProps {
  to: string;
  /** Figma uses 18px on Business Info, 16px elsewhere. */
  size?: 16 | 18;
}

export function BackLink({ to, size = 16 }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="flex items-center gap-[6px] text-primary hover:underline"
      style={{ fontSize: size, lineHeight: 1.5 }}
    >
      <img src="/assets/icon-arrow-left.svg" alt="" className="size-6 shrink-0" />
      <span className="font-medium">Go Back</span>
    </Link>
  );
}
