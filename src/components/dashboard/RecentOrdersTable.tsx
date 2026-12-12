import { useEffect, useRef, useState } from "react";
import type { OrderStatus, PaymentStatus, RecentOrder } from "../../lib/dashboardApi";

const PAYMENT_STYLES: Record<PaymentStatus, string> = {
  Paid: "bg-emerald-100 text-emerald-700",
  Failed: "bg-red-100 text-red-600",
  Pending: "bg-amber-100 text-amber-700",
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  Delivered: "bg-emerald-100 text-emerald-700",
  Processing: "bg-amber-100 text-amber-700",
  Cancelled: "bg-slate-200 text-slate-600",
};

const COLUMNS = [
  "Order ID",
  "Date",
  "Customer Name",
  "Items",
  "Total",
  "Payment",
  "Status",
  "Delivery",
];

function KebabIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="#667185" aria-hidden>
      <circle cx="8" cy="2.8" r="1.4" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="8" cy="13.2" r="1.4" />
    </svg>
  );
}

/** Figma 255:9725 — orders table with Payment/Status pills and kebab menu. */
export function RecentOrdersTable({ orders }: { orders: RecentOrder[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenId(null);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div
      ref={rootRef}
      className="overflow-x-auto rounded-[12px] bg-white [scrollbar-width:thin] lg:border lg:border-line"
    >
      <table className="w-full min-w-[680px] border-collapse text-left lg:min-w-[860px]">
        <thead>
          <tr className="bg-[#f0f4f8]">
            <th className="w-[52px] py-3.5 pl-5">
              <input
                type="checkbox"
                aria-label="Select all orders"
                className="size-4 rounded-[4px] border-field accent-primary align-middle"
              />
            </th>
            {COLUMNS.map((col) => (
              <th
                key={col}
                className="py-3.5 pr-4 text-[13px] leading-[18px] font-medium text-slate-3"
              >
                {col}
              </th>
            ))}
            <th className="w-[64px]" aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => {
            const menuOpen = openId === order.id;
            const openUpward = index >= orders.length - 2;
            return (
              <tr key={order.id} className="border-t border-[#eef1f5]">
                <td className="py-3 pr-4 pl-5">
                  <input
                    type="checkbox"
                    aria-label={`Select order ${order.id}`}
                    className="size-4 rounded-[4px] border-field accent-primary align-middle"
                  />
                </td>
                <td className="py-3 pr-4 text-[14px] leading-[20px] font-medium text-primary">
                  {order.id}
                </td>
                <td className="py-3 pr-4 text-[14px] leading-[20px] whitespace-nowrap text-ink-2">
                  {order.date}
                </td>
                <td className="py-3 pr-4 text-[14px] leading-[20px] whitespace-nowrap text-ink-2">
                  {order.customerName}
                </td>
                <td className="py-3 pr-4 text-[14px] leading-[20px] text-ink-2">{order.items}</td>
                <td className="py-3 pr-4 text-[14px] leading-[20px] font-semibold whitespace-nowrap text-ink">
                  ₦{order.total.toLocaleString("en-NG")}
                </td>
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[12px] leading-[16px] font-semibold ${PAYMENT_STYLES[order.payment]}`}
                  >
                    {order.payment}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[12px] leading-[16px] font-semibold ${STATUS_STYLES[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="py-3 pr-4 text-[14px] leading-[20px] text-ink-2">
                  {order.delivery}
                </td>
                <td className="relative py-3 pr-4">
                  <button
                    type="button"
                    aria-label={`Actions for order ${order.id}`}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    onClick={() => setOpenId(menuOpen ? null : order.id)}
                    className="grid size-8 place-items-center rounded-[8px] border border-line bg-white transition-colors hover:bg-dash-bg"
                  >
                    <KebabIcon />
                  </button>
                  {menuOpen && (
                    <div
                      role="menu"
                      className={`absolute right-4 z-20 w-[150px] rounded-[10px] border border-line bg-white p-1.5 shadow-[0px_12px_24px_rgba(16,24,40,0.12)] ${
                        openUpward ? "bottom-[calc(100%+2px)]" : "top-[calc(100%+2px)]"
                      }`}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => setOpenId(null)}
                        className="w-full rounded-[7px] px-3 py-2 text-left text-[14px] leading-[20px] text-ink hover:bg-dash-bg"
                      >
                        View Details
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
