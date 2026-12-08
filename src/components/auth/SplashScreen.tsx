import { useEffect, useState } from "react";

interface SplashScreenProps {
  onFinished: () => void;
}

export function SplashScreen({ onFinished }: SplashScreenProps) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const settleTimer = window.setTimeout(
      () => setIsLeaving(true),
      reduceMotion ? 500 : 4000,
    );

    return () => window.clearTimeout(settleTimer);
  }, []);

  useEffect(() => {
    if (!isLeaving) return;

    const finishTimer = window.setTimeout(onFinished, 350);
    return () => window.clearTimeout(finishTimer);
  }, [isLeaving, onFinished]);

  return (
    <div
      className={`fixed inset-0 z-9999 grid place-items-center overflow-hidden bg-primary transition-opacity duration-350 ${
        isLeaving ? "opacity-0" : "opacity-100"
      }`}
      role="status"
      aria-label="Loading GoMall Merchant"
    >
      <img
        src="/assets/logo-white.png"
        alt="GoMall Merchant"
        className="splash-logo w-35 max-w-[55vw] object-contain sm:w-42"
      />
    </div>
  );
}
