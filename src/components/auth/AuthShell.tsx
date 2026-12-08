import type { ReactNode } from "react";

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface BrandBlock {
  heading: string;
  sub: string;
}

interface AuthShellProps {
  /** Figma: 700px on Login/Forgot/OTP/Reset, 668px on Sign Up / Business Info. */
  panelWidth: number;
  /** Panel photo dim: 0.5 on Login/Forgot/OTP/Reset, 0.6 on Sign Up / Business Info. */
  panelOverlay: number;
  /** Testimonial card wash: 0.6 Login, 0.5 Sign Up / Business Info, 0.8 Forgot / OTP / Reset. */
  testimonialWash: number;
  testimonial: Testimonial;
  /** Which of the three carousel dots is lit; Figma advances it with the testimonial. */
  activeDot?: number;
  /** Present on Sign Up and Business Info only. */
  brand?: BrandBlock;
  children: ReactNode;
}

function TestimonialCard({
  testimonial,
  wash,
  activeDot,
}: {
  testimonial: Testimonial;
  wash: number;
  activeDot: number;
}) {
  return (
    <figure
      className="flex flex-col items-center gap-8 rounded-3xl p-8 shadow-[0px_20px_24px_0px_rgba(0,0,0,0.1),0px_8px_8px_0px_rgba(0,0,0,0.04)]"
      style={{ backgroundColor: `rgba(62, 56, 56, ${wash})` }}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary">
          <img src="/assets/icon-message.svg" alt="" className="size-6" />
        </div>
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <blockquote className="w-[290.405px] text-[14px] leading-normal text-white/90">
            {testimonial.quote}
          </blockquote>
          <figcaption className="flex flex-col items-center gap-1 whitespace-nowrap">
            <p className="text-[13px] font-semibold leading-[1.45] text-white">
              {testimonial.name}
            </p>
            <p className="text-[11px] leading-[1.45] text-brown-soft">
              {testimonial.role}
            </p>
          </figcaption>
        </div>
      </div>
      <div
        className="flex h-2 w-[43.6885px] shrink-0 items-center justify-between"
        aria-hidden
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`size-2 rounded-full ${i === activeDot ? "bg-primary" : "bg-white/20"}`}
          />
        ))}
      </div>
    </figure>
  );
}

export function AuthShell({
  panelWidth,
  panelOverlay,
  testimonialWash,
  testimonial,
  activeDot = 0,
  brand,
  children,
}: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-page lg:h-screen lg:flex-row lg:overflow-hidden">
      <aside
        className="relative hidden shrink-0 overflow-hidden lg:sticky lg:top-0 lg:block lg:h-screen"
        style={{ width: panelWidth }}
      >
        <video
          src="/assets/shop-interior-tour.mp4"
          poster="/assets/store-interior.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          className="absolute inset-0 size-full object-cover object-top"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(5, 65, 130, ${panelOverlay})` }}
          aria-hidden
        />
        <div
          className={`relative flex min-h-screen flex-col justify-between pt-12.25 ${
            brand ? "pr-1.75 pb-12 pl-15" : "px-15 pb-14"
          }`}
        >
          <div className="flex flex-col gap-14">
            <img
              src="/assets/logo-white.png"
              alt="GoMall"
              className="mt-px ml-1.5 w-25.25 object-contain"
            />
            {brand && (
              <div className="flex flex-col gap-3">
                <h1 className="text-[40px] leading-[1.2] font-semibold tracking-[-0.8px] text-white">
                  {brand.heading}
                </h1>
                <p className="w-123 max-w-full text-[16px] leading-normal text-white/70">
                  {brand.sub}
                </p>
              </div>
            )}
          </div>
          <div className="w-[354.4px] max-w-full self-center">
            <TestimonialCard
              testimonial={testimonial}
              wash={testimonialWash}
              activeDot={activeDot}
            />
          </div>
        </div>
      </aside>

      <main className="flex min-h-screen flex-1 flex-col px-6 py-10 lg:h-screen lg:overflow-y-auto lg:px-8 lg:py-10">
        {/* The wordmark is white, so mobile (no photo panel) sits it on a chip. */}
        <div className="mb-8 flex justify-center lg:hidden">
          <span className="rounded-[10px] bg-primary px-4 py-2">
            <img src="/assets/logo-white.png" alt="GoMall" className="h-11.5 w-auto" />
          </span>
        </div>
        <div className="mx-auto my-auto w-full">{children}</div>
      </main>
    </div>
  );
}
