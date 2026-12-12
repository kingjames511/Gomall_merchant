export interface DashboardStats {
  totalRevenueNet: number;
  totalOrders: number;
  productsListed: number;
  pendingOrders: number;
}

export interface SalesPoint {
  month: string;
  value: number;
}

export type PaymentStatus = "Paid" | "Failed" | "Pending";
export type OrderStatus = "Delivered" | "Processing" | "Cancelled";

export interface RecentOrder {
  id: string;
  date: string;
  customerName: string;
  items: number;
  total: number;
  payment: PaymentStatus;
  status: OrderStatus;
  delivery: "Delivery" | "Pickup";
}

export interface DashboardData {
  storeName: string;
  ownerName: string;
  stats: DashboardStats;
  sales: SalesPoint[];
  orders: RecentOrder[];
}

const EMPTY_DATA: DashboardData = {
  storeName: "N.K Collections",
  ownerName: "Nkem Adeleke",
  stats: { totalRevenueNet: 0, totalOrders: 0, productsListed: 0, pendingOrders: 0 },
  sales: [],
  orders: [],
};

const FILLED_DATA: DashboardData = {
  storeName: "N.K Collections",
  ownerName: "Nkem Adeleke",
  stats: { totalRevenueNet: 17460, totalOrders: 24, productsListed: 48, pendingOrders: 6 },
  sales: [
    { month: "Jan", value: 140000 },
    { month: "Feb", value: 215000 },
    { month: "Mar", value: 195000 },
    { month: "Apr", value: 225000 },
    { month: "May", value: 295000 },
    { month: "Jun", value: 255000 },
    { month: "Jul", value: 245000 },
    { month: "Aug", value: 330000 },
    { month: "Sep", value: 270000 },
    { month: "Oct", value: 335000 },
    { month: "Nov", value: 320000 },
    { month: "Dec", value: 370000 },
  ],
  orders: [
    {
      id: "#GM-10245",
      date: "Aug 17, 10:30",
      customerName: "John Doe",
      items: 3,
      total: 18500,
      payment: "Paid",
      status: "Delivered",
      delivery: "Delivery",
    },
    {
      id: "#GM-10244",
      date: "Aug 17, 09:15",
      customerName: "Mary Jane",
      items: 2,
      total: 12750,
      payment: "Failed",
      status: "Processing",
      delivery: "Pickup",
    },
    {
      id: "#GM-10243",
      date: "Aug 16, 16:40",
      customerName: "Emeka Obi",
      items: 5,
      total: 24300,
      payment: "Pending",
      status: "Processing",
      delivery: "Delivery",
    },
    {
      id: "#GM-10242",
      date: "Aug 16, 11:02",
      customerName: "Aisha Bello",
      items: 1,
      total: 8400,
      payment: "Paid",
      status: "Delivered",
      delivery: "Pickup",
    },
  ],
};

/** Mock data decides empty/filled (Figma 231:3791 vs 255:9725) — flip to preview empty. */
const USE_FILLED_MOCK = true;
const MOCK_DATA = USE_FILLED_MOCK ? FILLED_DATA : EMPTY_DATA;

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

/** Simulated fetch — replace the mock return with `api.get(...)` when the endpoint exists. */
export async function getDashboard(): Promise<DashboardData> {
  await wait(900);
  return MOCK_DATA;
}
