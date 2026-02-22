import { createMemo, createSignal, For } from "solid-js";
import { Button } from "../../blocks/Button/Button";
import { StatusBadge } from "../../blocks/StatusBadge/StatusBadge";
import { Breadcrumb } from "../../blocks/Breadcrumb/Breadcrumb";
import { PageHeader } from "../../layouts/PageHeader/PageHeader";
import {
  customers, openCustomer, CustomerStatus,
  getDealsForCustomer, getCylindersForCustomer, getActivitiesForCustomer,
} from "../../store/customer.store";
import { CreateCustomerModal } from "./CreateCustomerModal";
import { fmt } from "../../utils/fmt";
import styles from "./CustomerList.module.css";

const STATUS_MAP: Record<CustomerStatus, "confirmed"|"cancelled"|"draft"> = {
  active: "confirmed", inactive: "cancelled", prospect: "draft",
};
const STATUS_LABEL: Record<CustomerStatus, string> = {
  active: "Active", inactive: "Inactive", prospect: "Prospect",
};

export function CustomerList() {
  const [search, setSearch] = createSignal("");
  const [filterStatus, setFilterStatus] = createSignal<CustomerStatus | "all">("all");
  const [modalOpen, setModalOpen] = createSignal(false);

  const filtered = createMemo(() => {
    const q = search().toLowerCase();
    return customers.filter(c => {
      const matchSearch = !q
        || c.name.toLowerCase().includes(q)
        || c.code.toLowerCase().includes(q)
        || c.email.toLowerCase().includes(q)
        || c.industry.toLowerCase().includes(q);
      const matchStatus = filterStatus() === "all" || c.status === filterStatus();
      return matchSearch && matchStatus;
    });
  });

  // Aggregate stats
  const stats = createMemo(() => {
    const all = customers;
    const totalRevenue = all.reduce((s, c) => s + c.totalRevenue, 0);
    const active   = all.filter(c => c.status === "active").length;
    const prospect = all.filter(c => c.status === "prospect").length;
    const inactive = all.filter(c => c.status === "inactive").length;
    const totalOrders    = all.reduce((s, c) => s + getDealsForCustomer(c.id).length, 0);
    const totalCylinders = all.reduce((s, c) => s + getCylindersForCustomer(c.id).length, 0);
    const openActivities = all.reduce((s, c) =>
      s + getActivitiesForCustomer(c.id).filter(a => a.status !== "done").length, 0);
    return { total: all.length, active, prospect, inactive, totalRevenue, totalOrders, totalCylinders, openActivities };
  });

  return (
    <>
      <PageHeader
        left={<Breadcrumb items={[{ label: "CRM" }, { label: "Customers" }]} />}
        right={
          <>
            <Button variant="default" size="sm">⬡ Export</Button>
            <Button variant="primary" size="lg" onClick={() => setModalOpen(true)}>
              + New Customer
            </Button>
          </>
        }
      />

      {/* ── Stats strip — above the table ── */}
      <div class={styles.statsStrip}>
        {[
          { label: "Total Customers",  value: String(stats().total),              color: ""                  },
          { label: "Active",           value: String(stats().active),             color: "var(--green-11)"   },
          { label: "Prospect",         value: String(stats().prospect),           color: "var(--blue-11)"    },
          { label: "Inactive",         value: String(stats().inactive),           color: "var(--gray-8)"     },
          { label: "Total Revenue",    value: fmt(stats().totalRevenue),          color: "", mono: true      },
          { label: "Total Orders",     value: String(stats().totalOrders),        color: "", mono: true      },
          { label: "Total Cylinders",  value: String(stats().totalCylinders),     color: "", mono: true      },
          { label: "Open Activities",  value: String(stats().openActivities),     color: stats().openActivities > 0 ? "var(--red-11)" : "" },
        ].map(s => (
          <div class={styles.statCard}>
            <div class={styles.statCardValue} style={{ color: s.color || "var(--gray-12)" }}
              classList={{ [styles.mono]: !!s.mono }}>
              {s.value}
            </div>
            <div class={styles.statCardLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <div class={styles.body}>
        {/* Toolbar */}
        <div class={styles.toolbar}>
            <div class={styles.searchWrap}>
              <span class={styles.searchIcon}>⌕</span>
              <input
                class={styles.searchInput}
                type="text"
                placeholder="Search name, code, email, industry…"
                value={search()}
                onInput={e => setSearch(e.currentTarget.value)}
              />
            </div>
            <div class={styles.filters}>
              {(["all","active","prospect","inactive"] as const).map(s => (
                <button
                  class={`${styles.filterBtn} ${filterStatus() === s ? styles.filterBtnActive : ""}`}
                  onClick={() => setFilterStatus(s)}
                >
                  {s === "all" ? `All (${stats().total})` : `${STATUS_LABEL[s as CustomerStatus]} (${stats()[s as CustomerStatus]})`}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div class={styles.tableWrap}>
            <table class={styles.table}>
              <thead>
                <tr>
                  <th class={styles.th}>Customer</th>
                  <th class={styles.th}>Industry</th>
                  <th class={styles.th}>Primary Contact</th>
                  <th class={styles.th}>Assigned To</th>
                  <th class={`${styles.th} ${styles.r}`}>Revenue</th>
                  <th class={styles.th}>Status</th>
                  <th class={styles.th}>Since</th>
                  <th class={styles.th} style={{ width: "36px" }}></th>
                </tr>
              </thead>
              <tbody>
                <For each={filtered()} fallback={
                  <tr><td colspan="8" class={styles.empty}>No customers match your search.</td></tr>
                }>
                  {(c) => {
                    const primary = c.contacts.find(ct => ct.isPrimary);
                    return (
                      <tr class={styles.tr} onClick={() => openCustomer(c.id)}>
                        <td class={styles.td}>
                          <div class={styles.customerCell}>
                            {/* Logo or initial avatar */}
                            {c.logoUrl
                              ? <img src={c.logoUrl} class={styles.logoImg} alt={c.name} />
                              : <div class={styles.avatar}>{c.name.charAt(0)}</div>
                            }
                            <div>
                              <div class={styles.customerName}>{c.name}</div>
                              <div class={styles.customerCode}>{c.code}</div>
                            </div>
                          </div>
                        </td>
                        <td class={styles.td}><span class={styles.muted}>{c.industry || "—"}</span></td>
                        <td class={styles.td}>
                          {primary
                            ? <div>
                                <div class={styles.contactName}>{primary.name}</div>
                                <div class={styles.contactMeta}>{primary.email}</div>
                              </div>
                            : <span class={styles.muted}>—</span>
                          }
                        </td>
                        <td class={styles.td}><span class={styles.muted}>{c.assignedTo}</span></td>
                        <td class={`${styles.td} ${styles.r} ${styles.mono}`}>
                          {c.totalRevenue > 0 ? fmt(c.totalRevenue) : <span class={styles.muted}>—</span>}
                        </td>
                        <td class={styles.td}>
                          <StatusBadge status={STATUS_MAP[c.status]} label={STATUS_LABEL[c.status]} />
                        </td>
                        <td class={styles.td}><span class={styles.muted}>{c.createdAt}</span></td>
                        <td class={styles.td} onClick={e => e.stopPropagation()}>
                          <Button size="xs" variant="ghost">···</Button>
                        </td>
                      </tr>
                    );
                  }}
                </For>
              </tbody>
            </table>
          </div>
        </div>

      <CreateCustomerModal
        open={modalOpen()}
        onClose={() => setModalOpen(false)}
        onCreated={openCustomer}
      />
    </>
  );
}
