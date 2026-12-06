interface SuccessModalProps {
  heading: string;
  body: string;
  actionLabel: string;
  onAction: () => void;
}

/** Figma frame 227:16796 — 512×381 card over a full-screen scrim. */
export function SuccessModal({ heading, body, actionLabel, onAction }: SuccessModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-heading"
    >
      <div className="flex w-full max-w-lg flex-col items-center rounded-2xl bg-white px-6 py-5 text-center shadow-[0px_24px_48px_rgba(16,24,40,0.14)]">
        <img
          src="/assets/success-illustration.png"
          alt=""
          className="h-[137.33px] w-51.5 object-contain"
        />
        <div className="mt-5.75 flex w-full flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <h2
              id="success-heading"
              className="text-[24px] leading-[1.3] font-semibold tracking-[-0.48px] text-ink-success"
            >
              {heading}
            </h2>
            <p className="w-81 max-w-full text-[14px] leading-[1.45] text-muted">
              {body}
            </p>
          </div>
          <button
            type="button"
            onClick={onAction}
            className="h-13.75 w-full rounded-lg bg-primary px-6 text-[16px] leading-[1.45] font-semibold text-white transition-opacity hover:opacity-90"
          >
            {actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
