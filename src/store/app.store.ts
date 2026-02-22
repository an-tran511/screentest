import { createSignal } from "solid-js";
import { createStore } from "solid-js/store";

/* ═══════════════════════════════════════════════════════════
   NAV STATE
   Manages which module is active and whether the NavDrawer
   is open. Lifted here so App.tsx can wire Rail → Drawer.
   ═══════════════════════════════════════════════════════════ */
export const [activeModule, setActiveModule] = createSignal<string>("sales");
export const [drawerOpen, setDrawerOpen] = createSignal<boolean>(true);

export function openModule(modId: string) {
  if (modId === activeModule() && drawerOpen()) {
    setDrawerOpen(false);
    return;
  }
  setActiveModule(modId);
  setDrawerOpen(true);
}

export function closeDrawer() {
  setDrawerOpen(false);
}

/* ═══════════════════════════════════════════════════════════
   VIEW STATE
   Simple page routing — no router lib needed for this prototype.
   ═══════════════════════════════════════════════════════════ */
export type ViewName = "create" | "detail";
export const [currentView, setCurrentView] = createSignal<ViewName>("create");

/* ═══════════════════════════════════════════════════════════
   ORDER LINE STORE
   ═══════════════════════════════════════════════════════════ */
export interface OrderLine {
  id: string;
  product: string;
  sku: string;
  qty: number;
  price: number;
  disc: number; // percentage 0–100
}

const initialLines: OrderLine[] = [
  { id: "1", product: '27" 4K IPS Monitor',     sku: "MON-27-4K",    qty: 5,  price: 349.00, disc: 10 },
  { id: "2", product: "M.2 SSD 1TB NVMe",        sku: "SSD-M2-1TB",   qty: 10, price: 89.99,  disc: 0  },
  { id: "3", product: "DDR5 RAM 32GB Kit",        sku: "RAM-DDR5-32G", qty: 8,  price: 124.50, disc: 5  },
  { id: "4", product: "RTX 4070 12GB GDDR6X",    sku: "GPU-RTX-4070", qty: 2,  price: 599.00, disc: 0  },
  { id: "5", product: "USB-C Cable 2m 100W",      sku: "CAB-USB-C-2M", qty: 20, price: 12.99,  disc: 0  },
];

export const [lines, setLines] = createStore<OrderLine[]>(initialLines);

let nextId = 100;

export function addLine() {
  setLines((prev) => [
    ...prev,
    { id: String(nextId++), product: "", sku: "", qty: 1, price: 0, disc: 0 },
  ]);
}

export function removeLine(id: string) {
  setLines((prev) => prev.filter((l) => l.id !== id));
}

export function updateLine(id: string, field: keyof OrderLine, value: string | number) {
  setLines(
    (l) => l.id === id,
    field as any,
    typeof value === "string" ? parseFloat(value) || 0 : value
  );
}

export function lineSubtotal(line: OrderLine): number {
  return line.qty * line.price * (1 - line.disc / 100);
}

export function orderTotals() {
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const discount = lines.reduce((s, l) => s + l.qty * l.price * (l.disc / 100), 0);
  const tax      = (subtotal - discount) * 0.08;
  const shipping = 45;
  const total    = subtotal - discount + tax + shipping;
  return { subtotal, discount, tax, shipping, total };
}

/* ═══════════════════════════════════════════════════════════
   COMMENT STORE
   ═══════════════════════════════════════════════════════════ */
import type { Comment } from "../blocks/CommentThread/CommentThread";

const initialComments: Comment[] = [
  {
    id: "c1",
    authorInitials: "JD",
    authorName: "Jamie Dawson",
    authorColor: "linear-gradient(135deg, var(--blue-9), var(--violet-9))",
    time: "Nov 20 · 10:20",
    body: "GPU units on line 04 need anti-static packaging. Please flag for warehouse.",
  },
  {
    id: "c2",
    authorInitials: "MR",
    authorName: "Marcus Rivera",
    authorColor: "linear-gradient(135deg, var(--green-9), var(--blue-9))",
    time: "Nov 20 · 10:35",
    body: "Got it. Also checking SSD stock — partial return last week.",
  },
];

export const [comments, setComments] = createStore<Comment[]>(initialComments);

export function addComment(text: string) {
  const t = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  setComments((prev) => [
    ...prev,
    {
      id: String(Date.now()),
      authorInitials: "JD",
      authorName: "Jamie Dawson",
      authorColor: "linear-gradient(135deg, var(--blue-9), var(--violet-9))",
      time: t,
      body: text,
    },
  ]);
}
