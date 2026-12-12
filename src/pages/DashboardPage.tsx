import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DashboardShell } from "../components/dashboard/DashboardShell";
import { WelcomeModal } from "../components/dashboard/WelcomeModal";
import { SalesChart } from "../components/dashboard/SalesChart";
import { RecentOrdersTable } from "../components/dashboard/RecentOrdersTable";
import { getDashboard, type DashboardData } from "../lib/dashboardApi";

const WELCOMED_KEY = "gomall.merchant.welcomed";

const SUBTITLE_PHRASES = [
  "Here is a quick summary of your e-commerce performance today",
  "Your store's performance today, all in one quick glance",
  "Sales, orders and stock — your store at a glance today",
  "A quick look at how your store is doing today",
];

/** Types through synonymous subtitles with GSAP; screen readers get the static aria-label on the parent. */
function RotatingSubtitle() {
  const textRef = useRef<HTMLSpanElement>(null);
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    if (reduced) {
      el.textContent = SUBTITLE_PHRASES[0];
      return;
    }

    let timeline: gsap.core.Timeline | undefined;
    const proxy = { len: 0 };
    const render = (phrase: string) => {
      el.textContent = phrase.slice(0, Math.round(proxy.len));
    };
    const play = (index: number) => {
      const phrase = SUBTITLE_PHRASES[index % SUBTITLE_PHRASES.length];
      proxy.len = 0;
      render(phrase);
      timeline = gsap.timeline({ onComplete: () => play(index + 1) });
      timeline
        .to(proxy, {
          len: phrase.length,
          duration: phrase.length * 0.032,
          ease: "none",
          onUpdate: () => render(phrase),
        })
        .to(proxy, { len: phrase.length, duration: 2.2, ease: "none" })
        .to(proxy, {
          len: 0,
          duration: phrase.length * 0.014,
          ease: "power1.in",
          onUpdate: () => render(phrase),
        })
        .to(proxy, { len: 0, duration: 0.35, ease: "none" });
    };
    const startDelay = gsap.delayedCall(0.45, () => play(0));
    return () => {
      startDelay.kill();
      timeline?.kill();
    };
  }, [reduced]);

  return (
    <>
      <span ref={textRef} aria-hidden="true" />
      {!reduced && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[14px] w-[2px] translate-y-[3px] bg-primary motion-safe:animate-pulse"
        />
      )}
    </>
  );
}

function formatNaira(value: number) {
  if (value === 0) return "0";
  return `₦${value.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="grid size-[72px] place-items-center rounded-full bg-primary/10">
        <img src="/assets/dashboard/icon-shopping-bag-bold.svg" alt="" className="size-7" />
      </span>
      <p className="mt-4 text-[16px] leading-[20px] font-semibold text-ink-2">{title}</p>
      <p className="mt-1.5 text-[14px] leading-[20px] text-muted">{body}</p>
    </div>
  );
}

function DashboardSkeleton() {
  const bar = "animate-pulse rounded bg-[#e5e7eb]";
  return (
    <div aria-busy="true" aria-label="Loading dashboard">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className={`${bar} h-7 w-80 max-w-full`} />
          <div className={`${bar} mt-2.5 h-4 w-96 max-w-full`} />
        </div>
        <div className="flex gap-3">
          <div className={`${bar} h-11 w-36`} />
          <div className={`${bar} h-11 w-44`} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-[12px] border border-line bg-white p-5">
            <div className={`${bar} h-4 w-28`} />
            <div className={`${bar} mt-3 h-8 w-24`} />
            <div className={`${bar} mt-3 h-3 w-40`} />
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className={`${bar} h-6 w-40`} />
        <div className={`${bar} mt-2 h-4 w-32`} />
        <div className="mt-4 rounded-[12px] border border-line bg-white p-5">
          <div className={`${bar} h-[290px] w-full`} />
        </div>
      </div>

      <div className="mt-8">
        <div className={`${bar} h-6 w-36`} />
        <div className="mt-4 overflow-hidden rounded-[12px] border border-line bg-white">
          <div className={`${bar} h-[52px] w-full`} />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 border-t border-[#eef1f5] px-5 py-4">
              <div className={`${bar} h-4 w-4 shrink-0`} />
              <div className={`${bar} h-4 w-24`} />
              <div className={`${bar} h-4 w-28`} />
              <div className={`${bar} h-4 w-32`} />
              <div className={`${bar} ml-auto h-4 w-20`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    getDashboard().then((dashboard) => {
      if (cancelled) return;
      setData(dashboard);
      if (!localStorage.getItem(WELCOMED_KEY)) setShowWelcome(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!data || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dash-word",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power3.out" },
      );
      gsap.fromTo(
        ".dash-fade",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out" },
      );
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const currency = el.dataset.format === "currency";
        const obj = { value: 0 };
        gsap.to(obj, {
          value: target,
          duration: 1.1,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = currency
              ? formatNaira(Math.round(obj.value * 100) / 100)
              : `${Math.round(obj.value)}`;
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [data]);

  function dismissWelcome() {
    localStorage.setItem(WELCOMED_KEY, "true");
    setShowWelcome(false);
  }

  const stats = data
    ? [
        {
          label: "Total Revenue (Net)",
          value: data.stats.totalRevenueNet,
          format: "currency" as const,
          caption: "3% platform fee deducted",
          dotClass: "bg-teal-deep",
        },
        {
          label: "Total Orders",
          value: data.stats.totalOrders,
          format: "int" as const,
          caption: "All time processed orders",
          dotClass: "bg-slate-3",
        },
        {
          label: "Products Listed",
          value: data.stats.productsListed,
          format: "int" as const,
          caption: "Active store catalog",
          dotClass: "bg-slate-3",
        },
        {
          label: "Pending Orders",
          value: data.stats.pendingOrders,
          format: "int" as const,
          caption: "Requires immediate action",
          dotClass: "bg-amber-500",
        },
      ]
    : [];

  const chartEmpty = !data || data.sales.length === 0;
  const ordersEmpty = !data || data.orders.length === 0;
  const headingWords = data ? `Welcome back, ${data.storeName}`.split(" ") : [];

  return (
    <DashboardShell>
      <div ref={rootRef}>
        {!data ? (
          <DashboardSkeleton />
        ) : (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-[24px] leading-[29px] font-semibold text-ink">
                  {headingWords.map((word, i) => (
                    <span key={i} className="dash-word inline-block whitespace-pre">
                      {word}
                      {i < headingWords.length - 1 ? " " : ""}
                    </span>
                  ))}
                </h1>
                <p
                  className="dash-fade mt-1 min-h-[60px] text-[14px] leading-[20px] text-muted sm:min-h-10 lg:min-h-5"
                  aria-label={SUBTITLE_PHRASES[0]}
                >
                  <RotatingSubtitle />
                </p>
              </div>
              <div className="dash-fade flex flex-wrap gap-3">
                <button
                  type="button"
                  className="flex h-11 items-center gap-2 rounded-[8px] border border-primary bg-white px-5 text-[14px] leading-[20px] font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  <img src="/assets/dashboard/icon-bag-tick-alt.svg" alt="" className="size-4" />
                  Manage Stock
                </button>
                <button
                  type="button"
                  className="flex h-11 items-center gap-2 rounded-[8px] bg-primary px-5 text-[14px] leading-[20px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <img src="/assets/dashboard/icon-plus.svg" alt="" className="size-4" />
                  Add New Product
                </button>
              </div>
            </div>

            <section className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="dash-fade rounded-[12px] border border-line bg-white p-5"
                >
                  <p className="text-[13px] leading-[18px] text-slate-2">{stat.label}</p>
                  <p
                    className="mt-2 text-[28px] leading-8 font-semibold text-ink"
                    data-count={stat.value}
                    data-format={stat.format}
                  >
                    {stat.format === "currency" ? formatNaira(stat.value) : stat.value}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] leading-[15px] text-step">
                    <span className={`size-1.5 rounded-full ${stat.dotClass}`} aria-hidden />
                    {stat.caption}
                  </p>
                </div>
              ))}
            </section>

            <section className="dash-fade mt-8">
              <h2 className="text-[20px] leading-[24px] font-semibold text-ink">Sales Overview</h2>
              <p className="mt-1 text-[13px] leading-[18px] text-muted">Jan 2026 - Dec 2026</p>
              <div className="mt-4 rounded-[12px] border border-line bg-white">
                {chartEmpty ? (
                  <div className="grid h-[338px] place-items-center">
                    <EmptyState
                      title="No Sales Overview Yet"
                      body="You don't have any sales to display."
                    />
                  </div>
                ) : (
                  <div className="p-5">
                    <SalesChart data={data.sales} />
                  </div>
                )}
              </div>
            </section>

            <section className="dash-fade mt-8">
              <div className="flex items-center justify-between">
                <h2 className="text-[20px] leading-[24px] font-semibold text-ink">Recent Orders</h2>
                <span className="cursor-pointer text-[14px] leading-[20px] font-semibold text-primary hover:underline">
                  See all
                </span>
              </div>
              {ordersEmpty ? (
                <div className="grid place-items-center py-12">
                  <EmptyState
                    title="No Orders Found"
                    body="You don't have any orders to display yet."
                  />
                </div>
              ) : (
                <div className="mt-4">
                  <RecentOrdersTable orders={data.orders} />
                </div>
              )}
            </section>
          </>
        )}

        {showWelcome && <WelcomeModal onClose={dismissWelcome} />}
      </div>
    </DashboardShell>
  );
}
