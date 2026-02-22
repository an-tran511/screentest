import { createSignal } from "solid-js";
import { createStore } from "solid-js/store";

/* ═══════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════ */

export interface Contact {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

export type CustomerStatus = "active" | "inactive" | "prospect";

export interface Customer {
  id: string;
  code: string;
  name: string;
  industry: string;
  status: CustomerStatus;
  phone: string;
  email: string;
  website: string;
  logoUrl: string;          // data-URL or "" for placeholder
  address: { street: string; city: string; country: string };
  contacts: Contact[];
  assignedTo: string;
  totalRevenue: number;
  createdAt: string;
  tags: string[];
}

export type DealStatus =
  | "draft" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Deal {
  id: string; customerId: string; orderNo: string;
  date: string; deliveryDate: string;
  amount: number; status: DealStatus; items: number; rep: string;
}

export type CylinderStatus = "active" | "in-use" | "archived";

export interface PrintingCylinder {
  id: string; customerId: string; cylinderId: string;
  design: string; colors: number;
  widthMm: number; repeatMm: number;
  location: string; status: CylinderStatus;
  createdAt: string; lastUsed: string; notes: string;
}

export type ActivityType = "call" | "meeting" | "email" | "task";
export type ActivityStatus = "upcoming" | "done" | "overdue";

export interface Activity {
  id: string;
  customerId: string;
  type: ActivityType;
  title: string;
  dueDate: string;
  dueTime: string;
  assignedTo: string;
  status: ActivityStatus;
  notes: string;
  // Email-specific fields
  emailTo?: string;
  emailSubject?: string;
  emailBody?: string;
  emailSentAt?: string;
}

export interface CustomerComment {
  id: string; customerId: string;
  authorInitials: string; authorName: string; authorColor: string;
  time: string; body: string;
}

/* ═══════════════════════════════════════════════════════════
   SEED DATA
═══════════════════════════════════════════════════════════ */

const SEED_CUSTOMERS: Customer[] = [
  {
    id: "c1", code: "CUST-0001", name: "Acme Corporation",
    industry: "Food & Beverage", status: "active",
    phone: "+1 212 555 0100", email: "procurement@acme.com",
    website: "acme.com", logoUrl: "",
    address: { street: "123 Main St", city: "New York, NY 10001", country: "USA" },
    contacts: [
      { id: "ct1", name: "Sarah Chen",  title: "Procurement Manager", phone: "+1 212 555 0101", email: "s.chen@acme.com",  isPrimary: true  },
      { id: "ct2", name: "David Park",  title: "Finance Director",    phone: "+1 212 555 0102", email: "d.park@acme.com",  isPrimary: false },
    ],
    assignedTo: "Jamie Dawson", totalRevenue: 284500, createdAt: "Jan 12, 2023",
    tags: ["VIP", "Food"],
  },
  {
    id: "c2", code: "CUST-0002", name: "TechVentures Ltd",
    industry: "Electronics", status: "active",
    phone: "+1 415 555 0200", email: "orders@techventures.io",
    website: "techventures.io", logoUrl: "",
    address: { street: "456 Oak Ave", city: "San Francisco, CA 94102", country: "USA" },
    contacts: [
      { id: "ct3", name: "Marcus Rivera", title: "Operations Lead", phone: "+1 415 555 0201", email: "m.rivera@techventures.io", isPrimary: true },
    ],
    assignedTo: "Marcus Rivera", totalRevenue: 148200, createdAt: "Mar 5, 2023",
    tags: ["Electronics"],
  },
  {
    id: "c3", code: "CUST-0003", name: "Global Systems Inc",
    industry: "Packaging", status: "active",
    phone: "+1 312 555 0300", email: "info@globalsystems.com",
    website: "globalsystems.com", logoUrl: "",
    address: { street: "789 Lake Shore Dr", city: "Chicago, IL 60601", country: "USA" },
    contacts: [
      { id: "ct4", name: "Anna Kowalski", title: "Purchasing Director", phone: "+1 312 555 0301", email: "a.kowalski@globalsystems.com", isPrimary: true },
    ],
    assignedTo: "Maria Kim", totalRevenue: 392800, createdAt: "Jun 20, 2022",
    tags: ["Packaging", "VIP"],
  },
  {
    id: "c4", code: "CUST-0004", name: "Nordic Foods AS",
    industry: "Food & Beverage", status: "prospect",
    phone: "+47 22 55 0400", email: "contact@nordicfoods.no",
    website: "nordicfoods.no", logoUrl: "",
    address: { street: "Storgata 12", city: "Oslo 0155", country: "Norway" },
    contacts: [
      { id: "ct5", name: "Lars Eriksen", title: "CEO", phone: "+47 22 55 0401", email: "l.eriksen@nordicfoods.no", isPrimary: true },
    ],
    assignedTo: "Jamie Dawson", totalRevenue: 0, createdAt: "Nov 2, 2024",
    tags: ["Prospect", "Food"],
  },
  {
    id: "c5", code: "CUST-0005", name: "Sunrise Pharma",
    industry: "Pharmaceutical", status: "inactive",
    phone: "+65 6555 0500", email: "supply@sunrisepharma.sg",
    website: "sunrisepharma.sg", logoUrl: "",
    address: { street: "1 Fusionopolis Way", city: "Singapore 138632", country: "Singapore" },
    contacts: [
      { id: "ct6", name: "Wei Lin", title: "Supply Chain Manager", phone: "+65 6555 0501", email: "w.lin@sunrisepharma.sg", isPrimary: true },
    ],
    assignedTo: "Marcus Rivera", totalRevenue: 67400, createdAt: "Feb 14, 2023",
    tags: ["Pharma"],
  },
];

const SEED_DEALS: Deal[] = [
  { id: "d1", customerId: "c1", orderNo: "SO-2024-0892", date: "Nov 20, 2024", deliveryDate: "Nov 28, 2024", amount: 5051.77, status: "processing", items: 5, rep: "Jamie Dawson" },
  { id: "d2", customerId: "c1", orderNo: "SO-2024-0741", date: "Oct 8, 2024",  deliveryDate: "Oct 16, 2024", amount: 12840.00, status: "delivered",  items: 8, rep: "Jamie Dawson" },
  { id: "d3", customerId: "c1", orderNo: "SO-2024-0603", date: "Aug 14, 2024", deliveryDate: "Aug 22, 2024", amount: 7200.00, status: "delivered",  items: 3, rep: "Jamie Dawson" },
  { id: "d4", customerId: "c2", orderNo: "SO-2024-0880", date: "Nov 15, 2024", deliveryDate: "Nov 22, 2024", amount: 3400.00, status: "confirmed",  items: 4, rep: "Marcus Rivera" },
  { id: "d5", customerId: "c3", orderNo: "SO-2024-0901", date: "Nov 22, 2024", deliveryDate: "Dec 2, 2024",  amount: 18900.00, status: "confirmed",  items: 12, rep: "Maria Kim" },
];

const SEED_CYLINDERS: PrintingCylinder[] = [
  { id: "cy1", customerId: "c1", cylinderId: "CYL-2024-0041", design: "Acme Snack — Berry Burst",    colors: 8,  widthMm: 920, repeatMm: 640, location: "Rack A-3 · Shelf 2", status: "in-use",  createdAt: "Mar 2024", lastUsed: "Nov 2024", notes: "Premium design, handle with care." },
  { id: "cy2", customerId: "c1", cylinderId: "CYL-2024-0042", design: "Acme Snack — Original",       colors: 6,  widthMm: 920, repeatMm: 640, location: "Rack A-3 · Shelf 3", status: "active",  createdAt: "Mar 2024", lastUsed: "Sep 2024", notes: "" },
  { id: "cy3", customerId: "c1", cylinderId: "CYL-2023-0018", design: "Acme Premium — Gold Foil",    colors: 10, widthMm: 1050,repeatMm: 720, location: "Rack B-1 · Shelf 1", status: "active",  createdAt: "Aug 2023", lastUsed: "Oct 2024", notes: "Gold ink — check viscosity before run." },
  { id: "cy4", customerId: "c1", cylinderId: "CYL-2022-0007", design: "Acme Legacy — Original",      colors: 4,  widthMm: 800, repeatMm: 580, location: "Archive · Bay 2",     status: "archived",createdAt: "Jan 2022", lastUsed: "Dec 2022", notes: "Discontinued label." },
  { id: "cy5", customerId: "c3", cylinderId: "CYL-2024-0055", design: "GlobalSys Flexible Pack A",   colors: 7,  widthMm: 1100,repeatMm: 800, location: "Rack C-2 · Shelf 1", status: "in-use",  createdAt: "Jun 2024", lastUsed: "Nov 2024", notes: "" },
  { id: "cy6", customerId: "c3", cylinderId: "CYL-2024-0056", design: "GlobalSys Flexible Pack B",   colors: 5,  widthMm: 1100,repeatMm: 800, location: "Rack C-2 · Shelf 2", status: "active",  createdAt: "Jun 2024", lastUsed: "Oct 2024", notes: "" },
];

const SEED_ACTIVITIES: Activity[] = [
  // ── OVERDUE ──
  {
    id: "a3", customerId: "c1", type: "task",
    title: "Send cylinder inspection report",
    dueDate: "Nov 15, 2024", dueTime: "", assignedTo: "Marcus Rivera", status: "overdue",
    notes: "CYL-2024-0041 and CYL-2023-0018 due for 6-month inspection.",
  },

  // ── UPCOMING ──
  {
    id: "a1", customerId: "c1", type: "call",
    title: "Q1 2025 forecast review",
    dueDate: "Nov 28, 2024", dueTime: "10:00 AM", assignedTo: "Jamie Dawson", status: "upcoming",
    notes: "Discuss projected order volumes, new SKU launches, and Berry Burst v2 timeline.",
  },
  {
    id: "a2", customerId: "c1", type: "meeting",
    title: "Design approval — Berry Burst v2",
    dueDate: "Dec 3, 2024", dueTime: "02:00 PM", assignedTo: "Jamie Dawson", status: "upcoming",
    notes: "Client to bring full brand team. Confirm Pantone refs before meeting.",
  },
  {
    id: "a6", customerId: "c1", type: "email",
    title: "Send revised pricing for Q1",
    dueDate: "Nov 27, 2024", dueTime: "", assignedTo: "Jamie Dawson", status: "upcoming",
    notes: "Attach updated price list PDF. Reference conversation from Nov 20 call.",
    emailTo: "s.chen@acme.com",
    emailSubject: "Acme Corporation — Updated Q1 2025 Pricing",
  },

  // ── DONE ──
  {
    id: "a4", customerId: "c1", type: "email",
    title: "SO-2024-0892 delivery ETA confirmation",
    dueDate: "Nov 22, 2024", dueTime: "", assignedTo: "Jamie Dawson", status: "done",
    notes: "",
    emailTo: "s.chen@acme.com",
    emailSubject: "RE: Delivery update — SO-2024-0892",
    emailBody: "Hi Sarah,\n\nJust to confirm — your order SO-2024-0892 is on track for delivery by Nov 28. The warehouse team confirmed all 5 line items are packed and will be dispatched on Nov 26 via Express.\n\nLet me know if you need the tracking number.\n\nBest,\nJamie",
    emailSentAt: "Nov 22, 2024 · 09:14",
  },
  {
    id: "a7", customerId: "c1", type: "call",
    title: "Initial onboarding call",
    dueDate: "Nov 20, 2024", dueTime: "11:00 AM", assignedTo: "Jamie Dawson", status: "done",
    notes: "Confirmed account terms, payment net-30, first order SO-2024-0892 placed. Sarah to send cylinder artwork files by EOW.",
  },
  {
    id: "a8", customerId: "c1", type: "email",
    title: "Welcome email + account setup",
    dueDate: "Jan 13, 2023", dueTime: "", assignedTo: "Jamie Dawson", status: "done",
    emailTo: "procurement@acme.com",
    emailSubject: "Welcome to NexusERP — Your account is ready",
    emailBody: "Dear Acme Corporation team,\n\nYour NexusERP account is now active. Your account code is CUST-0001.\n\nYour dedicated account manager is Jamie Dawson (jamie@nexuserp.com, +1 555 100 2000).\n\nWe look forward to a long partnership.\n\nBest regards,\nNexusERP Team",
    emailSentAt: "Jan 13, 2023 · 08:30",
    notes: "",
  },
  {
    id: "a9", customerId: "c1", type: "task",
    title: "Upload cylinder artwork from Acme",
    dueDate: "Nov 26, 2024", dueTime: "", assignedTo: "Marcus Rivera", status: "done",
    notes: "Received 3 artwork files from Sarah Chen. Uploaded to CYL-2024-0041, CYL-2024-0042, CYL-2023-0018.",
  },
  // c2 activities
  {
    id: "a5", customerId: "c2", type: "call",
    title: "Onboarding call — new account",
    dueDate: "Nov 26, 2024", dueTime: "11:00 AM", assignedTo: "Marcus Rivera", status: "upcoming",
    notes: "",
  },
];

const SEED_COMMENTS: CustomerComment[] = [
  {
    id: "cc1", customerId: "c1",
    authorInitials: "JD", authorName: "Jamie Dawson",
    authorColor: "linear-gradient(135deg,var(--blue-9),var(--violet-9))",
    time: "Nov 20 · 09:15",
    body: "Sarah confirmed they want to start the Berry Burst v2 design in Q1. Sending brief to design team this week.",
  },
  {
    id: "cc2", customerId: "c1",
    authorInitials: "MR", authorName: "Marcus Rivera",
    authorColor: "linear-gradient(135deg,var(--green-9),var(--blue-9))",
    time: "Nov 20 · 11:42",
    body: "CYL-2024-0041 is currently on press for run #14. ETA off press Nov 27. Will need re-inspection before next run.",
  },
  {
    id: "cc3", customerId: "c1",
    authorInitials: "MK", authorName: "Maria Kim",
    authorColor: "linear-gradient(135deg,var(--amber-9),var(--orange-9))",
    time: "Nov 21 · 14:05",
    body: "Heads up — Acme's payment for SO-2024-0741 cleared today. Net-30 terms are being respected consistently.",
  },
];

/* ═══════════════════════════════════════════════════════════
   STORES
═══════════════════════════════════════════════════════════ */

export const [customers, setCustomers] = createStore<Customer[]>(SEED_CUSTOMERS);
export const [deals, setDeals] = createStore<Deal[]>(SEED_DEALS);
export const [cylinders, setCylinders] = createStore<PrintingCylinder[]>(SEED_CYLINDERS);
export const [activities, setActivities] = createStore<Activity[]>(SEED_ACTIVITIES);
export const [customerComments, setCustomerComments] = createStore<CustomerComment[]>(SEED_COMMENTS);

/* ── Selectors ── */
export const getCustomerById        = (id: string) => customers.find(c => c.id === id);
export const getDealsForCustomer    = (id: string) => deals.filter(d => d.customerId === id);
export const getCylindersForCustomer= (id: string) => cylinders.filter(c => c.customerId === id);
export const getActivitiesForCustomer=(id: string) => activities.filter(a => a.customerId === id);
export const getCommentsForCustomer = (id: string) => customerComments.filter(c => c.customerId === id);

/* ── Mutations ── */
let nextCustomerId = 100;

export function createCustomer(data: Omit<Customer, "id"|"code"|"totalRevenue"|"createdAt"|"contacts"|"tags"> & {
  contactName: string; contactTitle: string; contactPhone: string; contactEmail: string;
}) {
  const id = String(nextCustomerId++);
  const now = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const customer: Customer = {
    id, code: `CUST-${String(id).padStart(4,"0")}`,
    name: data.name, industry: data.industry, status: data.status,
    phone: data.phone, email: data.email, website: data.website,
    logoUrl: data.logoUrl,
    address: data.address,
    assignedTo: data.assignedTo,
    totalRevenue: 0, createdAt: now, tags: [],
    contacts: data.contactName ? [{
      id: `ct-${Date.now()}`,
      name: data.contactName, title: data.contactTitle,
      phone: data.contactPhone, email: data.contactEmail,
      isPrimary: true,
    }] : [],
  };
  setCustomers(prev => [...prev, customer]);
  return customer;
}

export function updateCustomerLogo(id: string, logoUrl: string) {
  setCustomers(c => c.id === id, "logoUrl", logoUrl);
}

export function addCustomerComment(customerId: string, body: string) {
  const t = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  setCustomerComments(prev => [...prev, {
    id: String(Date.now()), customerId,
    authorInitials: "JD", authorName: "Jamie Dawson",
    authorColor: "linear-gradient(135deg,var(--blue-9),var(--violet-9))",
    time: `${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })} · ${t}`,
    body,
  }]);
}

export function addActivity(data: Omit<Activity, "id">) {
  setActivities(prev => [...prev, { id: String(Date.now()), ...data }]);
}

export function markActivityDone(id: string) {
  setActivities(a => a.id === id, "status", "done");
}

/* ── CRM navigation ── */
export const [selectedCustomerId, setSelectedCustomerId] = createSignal<string | null>(null);
export type CrmView = "list" | "detail";
export const [crmView, setCrmView] = createSignal<CrmView>("list");

export function openCustomer(id: string) {
  setSelectedCustomerId(id);
  setCrmView("detail");
}

export function backToList() {
  setSelectedCustomerId(null);
  setCrmView("list");
}
