import type { NavRailModule } from "../layouts/NavRail/NavRail";
import type { NavDrawerSection } from "../layouts/NavDrawer/NavDrawer";

/* ═══════════════════════════════════════════════════════════
   NAV RAIL MODULES
   Shown in the 64px dark primary rail.
   ═══════════════════════════════════════════════════════════ */
export const NAV_MODULES: NavRailModule[] = [
  { id: "dashboard",     icon: "⬚", label: "Dash"    },
  { id: "sales",         icon: "📈", label: "Sales"   },
  { id: "crm",           icon: "👥", label: "CRM"     },
  { id: "inventory",     icon: "▦",  label: "Stock"   },
  { id: "manufacturing", icon: "⚙",  label: "MFG"     },
  { id: "finance",       icon: "$",  label: "Finance" },
];

/* ═══════════════════════════════════════════════════════════
   NAV DRAWER SECTIONS per module
   ═══════════════════════════════════════════════════════════ */
export const MODULE_SECTIONS: Record<string, {
  icon: string;
  label: string;
  color: string;
  sections: NavDrawerSection[];
}> = {
  dashboard: {
    icon: "⬚", label: "Dashboard", color: "var(--gray-3)",
    sections: [
      { label: "Overview", items: [
        { icon: "◈", label: "My Dashboard" },
        { icon: "≋", label: "Reports" },
      ]},
    ],
  },

  sales: {
    icon: "📈", label: "Sales", color: "var(--blue-3)",
    sections: [
      { label: "Orders", items: [
        { icon: "≡", label: "Sale Orders",  badge: "7",   badgeVariant: "danger",  active: true },
        { icon: "◻", label: "Quotations",   badge: "3",   badgeVariant: "info"  },
        { icon: "↩", label: "Returns" },
      ]},
      { label: "Customers", items: [
        { icon: "👤", label: "Customers",   badge: "124", badgeVariant: "neutral" },
        { icon: "◈", label: "Contacts" },
      ]},
      { label: "Catalog", items: [
        { icon: "▦", label: "Products" },
        { icon: "$", label: "Pricing" },
        { icon: "⊞", label: "Price Lists" },
      ]},
      { label: "Reporting", items: [
        { icon: "≋", label: "Sales Analysis" },
        { icon: "◈", label: "Forecast" },
      ]},
    ],
  },

  crm: {
    icon: "👥", label: "CRM", color: "var(--teal-3)",
    sections: [
      { label: "Pipeline", items: [
        { icon: "◈", label: "Leads" },
        { icon: "▦", label: "Opportunities" },
        { icon: "⊞", label: "Activities" },
      ]},
      { label: "Contacts", items: [
        { icon: "👤", label: "Contacts" },
        { icon: "🏢", label: "Companies" },
      ]},
    ],
  },

  inventory: {
    icon: "▦", label: "Inventory", color: "var(--orange-3)",
    sections: [
      { label: "Stock", items: [
        { icon: "▦", label: "All Products",    active: true },
        { icon: "⬇", label: "Receipts",        badge: "2", badgeVariant: "info"   },
        { icon: "↗", label: "Transfers" },
      ]},
      { label: "Replenishment", items: [
        { icon: "↗", label: "Purchase Orders", badge: "3", badgeVariant: "danger" },
        { icon: "◈", label: "Reorder Rules" },
      ]},
      { label: "Config", items: [
        { icon: "⊞", label: "Warehouses" },
        { icon: "⚙", label: "Locations" },
      ]},
    ],
  },

  manufacturing: {
    icon: "⚙", label: "Manufacturing", color: "var(--violet-3)",
    sections: [
      { label: "Production", items: [
        { icon: "⚙", label: "Work Orders", badge: "5", badgeVariant: "warning" },
        { icon: "≡", label: "MO List" },
        { icon: "◈", label: "Planning" },
      ]},
      { label: "Products", items: [
        { icon: "▦", label: "Bill of Materials" },
        { icon: "⊞", label: "Workcenter" },
      ]},
    ],
  },

  finance: {
    icon: "$", label: "Finance", color: "var(--green-3)",
    sections: [
      { label: "Accounting", items: [
        { icon: "⊞", label: "Invoices",  badge: "4", badgeVariant: "danger" },
        { icon: "≋", label: "Payments" },
        { icon: "$", label: "Expenses" },
      ]},
      { label: "Reporting", items: [
        { icon: "≋", label: "P&L Report" },
        { icon: "◈", label: "Balance Sheet" },
      ]},
    ],
  },

  settings: {
    icon: "⚙", label: "Settings", color: "var(--gray-3)",
    sections: [
      { label: "System", items: [
        { icon: "⚙", label: "General" },
        { icon: "👤", label: "Users & Roles" },
        { icon: "⊞", label: "Integrations" },
      ]},
    ],
  },
};

export const PRODUCTS = [
  { name: '27" 4K IPS Monitor',    sku: "MON-27-4K",    price: 349.00 },
  { name: "M.2 SSD 1TB NVMe",      sku: "SSD-M2-1TB",   price: 89.99  },
  { name: "DDR5 RAM 32GB Kit",      sku: "RAM-DDR5-32G", price: 124.50 },
  { name: "RTX 4070 12GB GDDR6X",  sku: "GPU-RTX-4070", price: 599.00 },
  { name: "USB-C Cable 2m 100W",    sku: "CAB-USB-C-2M", price: 12.99  },
  { name: "M.2 SSD 500GB",          sku: "SSD-M2-500G",  price: 54.99  },
  { name: "Mech Keyboard TKL",      sku: "KBD-MECH-BK",  price: 79.00  },
];
