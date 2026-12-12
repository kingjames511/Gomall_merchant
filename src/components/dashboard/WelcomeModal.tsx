import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Figma 261:17512 — 512×412 card over a blurred scrim. */
export function WelcomeModal({ onClose }: { onClose: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.94, y: 16, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" },
      );
      gsap.fromTo(
        ".welcome-illustration",
        { scale: 0.6, opacity: 0, rotate: -6 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.6, delay: 0.12, ease: "back.out(2)" },
      );
    }, cardRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 px-6 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-heading"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-[512px] flex-col items-center gap-8 rounded-2xl bg-white px-10 py-8 text-center shadow-[0px_24px_48px_rgba(16,24,40,0.14)]"
      >
        {/* Source illustration has a black bg; converted to alpha on disk so it sits on white like Figma. */}
        <img
          src="/assets/dashboard/welcome-illustration.png"
          alt=""
          className="welcome-illustration h-[120px] w-[180px] object-cover"
        />
        <div className="flex w-full flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <h2
              id="welcome-heading"
              className="font-inter text-[26px] leading-[32px] font-medium tracking-[0.5px] text-[#1a1717]"
            >
              Welcome to GoMalL Merchant!
            </h2>
            <p className="w-[428px] max-w-full text-[14px] leading-[24px] text-muted">
              Your store is ready to grow. Manage your products, track inventory, and receive
              customer orders all in one place.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-[52px] w-full rounded-[8px] bg-primary font-bevietnam text-[16px] leading-[24px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            Let&apos;s Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
