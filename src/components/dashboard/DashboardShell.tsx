import { useEffect, useRef, useState, type ReactNode } from "react";

const NAV_ITEMS = [
  { label: "Dashboard", icon: "/assets/dashboard/icon-category.svg", active: true },
  { label: "Products", icon: "/assets/dashboard/icon-box.svg", active: false },
  { label: "Orders", icon: "/assets/dashboard/icon-bag-2.svg", active: false },
  { label: "Inventory", icon: "/assets/dashboard/icon-bag-tick.svg", active: false },
  { label: "Settings", icon: "/assets/dashboard/icon-settings.svg", active: false },
];

const SIDEBAR_SCROLLBAR =
  "[scrollbar-color:rgba(255,255,255,0.25)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="flex shrink-0 flex-col px-4 pt-6">
        <img src="/assets/logo-white.png" alt="GoMalL" className="ml-2.5 w-[105px] object-contain" />

        <div className="mt-7 flex h-16 items-center gap-3 rounded-[12px] border border-white/10 bg-white/[0.08] px-3">
          <img src="/assets/dashboard/store-avatar.png" alt="" className="size-7 rounded-full object-cover" />
          <div>
            <p className="text-[16px] leading-[19px] font-semibold">N.K Collections</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] leading-[15px] text-teal-300">
              <span className="size-1.5 rounded-full bg-teal-400" aria-hidden />
              Verified Vendor
            </p>
          </div>
        </div>

        <nav className="mt-7 flex flex-col gap-1" aria-label="Merchant">
          {NAV_ITEMS.map((item) => (
            <span
              key={item.label}
              onClick={onNavigate}
              aria-current={item.active ? "page" : undefined}
              className={`flex h-[52px] cursor-pointer items-center gap-3 rounded-[10px] px-3 text-[18px] leading-[24px] transition-colors ${
                item.active
                  ? "bg-white/[0.08] font-medium text-white"
                  : "text-step hover:bg-white/[0.04] hover:text-white/80"
              }`}
            >
              <img src={item.icon} alt="" className="size-5 shrink-0" />
              {item.label}
            </span>
          ))}
        </nav>
      </div>

      <div className="mt-auto flex shrink-0 flex-col gap-5 px-4 pt-6 pb-6">
        <div className="relative h-[171px] overflow-hidden rounded-[12px] bg-[linear-gradient(140deg,#12467e_0%,#02162b_78%)] p-4">
          <img
            src="/assets/logo-white.png"
            alt=""
            aria-hidden
            className="absolute -right-3 -bottom-5 w-24 rotate-[-8deg] opacity-[0.13]"
          />
          <h2 className="text-[15px] leading-[19px] font-semibold">Commission Model</h2>
          <p className="relative mt-2.5 w-[190px] text-[13px] leading-[1.45] text-white/70">
            E-STORES charges a simple flat 3% commission on each sale to support server
            infrastructure and direct portal payments.
          </p>
        </div>

        <div className="flex items-center gap-3 px-1">
          <span className="relative shrink-0">
            <img src="/assets/dashboard/store-avatar.png" alt="" className="size-10 rounded-full object-cover" />
            <img
              src="/assets/dashboard/icon-verified-tick.svg"
              alt=""
              className="absolute -right-0.5 -bottom-0.5 size-4"
            />
          </span>
          <div>
            <p className="text-[14px] leading-[19px] font-semibold">N.K Collections</p>
            <p className="text-[12px] leading-[16px] text-step">Merchant</p>
          </div>
          <img
            src="/assets/dashboard/icon-login.svg"
            alt="Log out"
            onClick={onNavigate}
            className="ml-auto size-5 cursor-pointer"
          />
        </div>
      </div>
    </>
  );
}

/** Figma 231:3791 — 280px navy sidebar (sticky), white topbar, #F9FAFB main. */
export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen bg-dash-bg font-inter">
      <aside
        className={`sticky top-0 hidden h-screen w-[280px] shrink-0 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain bg-sidebar text-white lg:flex ${SIDEBAR_SCROLLBAR}`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile drawer: same sidebar content, slides in over a scrim below lg. */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`} inert={!mobileOpen}>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/50 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          id="mobile-sidebar"
          role="dialog"
          aria-modal={mobileOpen}
          aria-label="Merchant navigation"
          className={`absolute top-0 left-0 flex h-dvh w-[280px] flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain bg-sidebar text-white transition-transform duration-300 ease-out ${SIDEBAR_SCROLLBAR} ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-3 z-10 grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <SidebarContent onNavigate={() => setMobileOpen(false)} />
        </aside>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-line bg-white px-4 lg:px-8">
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-sidebar"
              onClick={() => setMobileOpen(true)}
              className="-ml-1 mr-3 grid size-10 shrink-0 place-items-center rounded-[8px] text-ink-2 transition-colors hover:bg-dash-bg lg:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <p className="text-[20px] leading-[24px] font-semibold text-ink-2">Merchant Console</p>
          </div>
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Notifications"
              className="relative grid size-9 place-items-center rounded-full bg-[#f2f6fa]"
            >
              <img src="/assets/dashboard/icon-notification.svg" alt="" className="size-5" />
              <span className="absolute top-[7px] right-[8px] size-2 rounded-full bg-[#f04438] ring-2 ring-white" />
            </button>
            <span className="mx-4 h-6 w-px bg-line" aria-hidden />
            <img src="/assets/dashboard/store-avatar.png" alt="" className="size-10 rounded-full object-cover" />
            <div className="ml-3 hidden sm:block">
              <p className="text-[16px] leading-[19px] font-semibold text-ink">Nkem Adeleke</p>
              <p className="text-[12px] leading-[16px] text-slate-2">Merchant Mode</p>
            </div>
          </div>
        </header>

        <main className="px-4 py-5 lg:px-8 lg:py-6">{children}</main>
      </div>
    </div>
  );
}
