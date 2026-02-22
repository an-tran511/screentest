import { createSignal, For, Show } from "solid-js";
import { Button } from "../../blocks/Button/Button";
import { StatusBadge, Tag } from "../../blocks/StatusBadge/StatusBadge";
import { Breadcrumb } from "../../blocks/Breadcrumb/Breadcrumb";
import { PageHeader } from "../../layouts/PageHeader/PageHeader";
import {
  getCustomerById, selectedCustomerId,
  backToList, CustomerStatus,
  getDealsForCustomer, getCylindersForCustomer,
  updateCustomerLogo,
} from "../../store/customer.store";
import { OverviewTab } from "./tabs/OverviewTab";
import { DealsTab } from "./tabs/DealsTab";
import { CylindersTab } from "./tabs/CylindersTab";
import { fmt } from "../../utils/fmt";
import styles from "./CustomerDetail.module.css";

type Tab = "overview" | "deals" | "cylinders";

const STATUS_MAP: Record<CustomerStatus, any> = {
  active: "confirmed", inactive: "cancelled", prospect: "draft",
};
const STATUS_LABEL: Record<CustomerStatus, string> = {
  active: "Active", inactive: "Inactive", prospect: "Prospect",
};

export function CustomerDetail() {
  const [activeTab, setActiveTab] = createSignal<Tab>("overview");

  const customer  = () => getCustomerById(selectedCustomerId() ?? "");
  const dealCount = () => getDealsForCustomer(selectedCustomerId() ?? "").length;
  const cylCount  = () => getCylindersForCustomer(selectedCustomerId() ?? "").length;

  let logoInputRef: HTMLInputElement | undefined;

  const handleLogoChange = (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file || !selectedCustomerId()) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateCustomerLogo(selectedCustomerId()!, ev.target?.result as string ?? "");
    };
    reader.readAsDataURL(file);
  };

  const TABS: { id: Tab; label: string; badge?: () => number }[] = [
    { id: "overview",  label: "Overview"  },
    { id: "deals",     label: "Deals",     badge: dealCount },
    { id: "cylinders", label: "Cylinders", badge: cylCount  },
  ];

  return (
    <Show when={customer()} fallback={<div class={styles.notFound}>Customer not found.</div>}>
      {(c) => (
        <>
          <PageHeader
            left={
              <Breadcrumb items={[
                { label: "CRM",       onClick: backToList },
                { label: "Customers", onClick: backToList },
                { label: c().name },
              ]} />
            }
            right={
              <>
                <StatusBadge status={STATUS_MAP[c().status]} label={STATUS_LABEL[c().status]} />
                <Button size="sm" variant="ghost">✏ Edit</Button>
                <Button size="sm" variant="primary">+ New Order</Button>
              </>
            }
          />

          <div class={styles.body}>
            {/* ── Left: Profile sidebar ── */}
            <aside class={styles.sidebar}>

              {/* Logo / avatar — click to upload */}
              <div class={styles.profileHead}>
                <button
                  class={styles.logoBtn}
                  onClick={() => logoInputRef?.click()}
                  title="Click to upload logo"
                >
                  <Show when={c().logoUrl} fallback={
                    <div class={styles.profileAvatar}>{c().name.charAt(0)}</div>
                  }>
                    <img src={c().logoUrl} class={styles.logoImg} alt="Company logo" />
                  </Show>
                  <div class={styles.logoOverlay}>Upload</div>
                </button>
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleLogoChange}
                />
                <div class={styles.profileName}>{c().name}</div>
                <div class={styles.profileCode}>{c().code}</div>
                <div class={styles.profileTags}>
                  <For each={c().tags}>{tag => <Tag variant="blue">{tag}</Tag>}</For>
                </div>
              </div>

              {/* Quick stats — stacked */}
              <div class={styles.statsBlock}>
                {[
                  { label: "Total Revenue", value: c().totalRevenue > 0 ? fmt(c().totalRevenue) : "—", mono: true },
                  { label: "Orders",        value: String(dealCount()),  mono: true },
                  { label: "Cylinders",     value: String(cylCount()),   mono: true },
                ].map(s => (
                  <div class={styles.statRow}>
                    <span class={styles.statLabel}>{s.label}</span>
                    <span class={`${styles.statValue} ${s.mono ? styles.mono : ""}`}>{s.value}</span>
                  </div>
                ))}
              </div>

              {/* Company info */}
              <div class={styles.infoSection}>
                <div class={styles.infoTitle}>Company</div>
                <div class={styles.infoRow}><span class={styles.infoIcon}>🏢</span><span class={styles.infoVal}>{c().industry || "—"}</span></div>
                <div class={styles.infoRow}><span class={styles.infoIcon}>📞</span><span class={styles.infoVal}>{c().phone || "—"}</span></div>
                <div class={styles.infoRow}><span class={styles.infoIcon}>✉</span><a href={`mailto:${c().email}`} class={styles.infoLink}>{c().email || "—"}</a></div>
                <Show when={c().website}>
                  <div class={styles.infoRow}><span class={styles.infoIcon}>🌐</span><a href={`https://${c().website}`} target="_blank" class={styles.infoLink}>{c().website}</a></div>
                </Show>
              </div>

              <div class={styles.infoSection}>
                <div class={styles.infoTitle}>Address</div>
                <div class={styles.infoRow}>
                  <span class={styles.infoIcon}>📍</span>
                  <span class={styles.infoVal}>{c().address.street}<br />{c().address.city}<br />{c().address.country}</span>
                </div>
              </div>

              <div class={styles.infoSection}>
                <div class={styles.infoTitle}>
                  Contacts
                  <button class={styles.infoTitleAction}>+ Add</button>
                </div>
                <For each={c().contacts}>
                  {(ct) => (
                    <div class={styles.contact}>
                      <div class={styles.contactAvatar}>{ct.name.charAt(0)}</div>
                      <div class={styles.contactBody}>
                        <div class={styles.contactName}>
                          {ct.name}
                          <Show when={ct.isPrimary}>
                            <span class={styles.primaryBadge}>Primary</span>
                          </Show>
                        </div>
                        <div class={styles.contactTitle}>{ct.title}</div>
                        <a href={`mailto:${ct.email}`} class={styles.contactLink}>{ct.email}</a>
                      </div>
                    </div>
                  )}
                </For>
              </div>

              <div class={styles.infoSection}>
                <div class={styles.infoTitle}>Assignment</div>
                <div class={styles.infoRow}><span class={styles.infoIcon}>👤</span><span class={styles.infoVal}>{c().assignedTo}</span></div>
                <div class={styles.infoRow}><span class={styles.infoIcon}>📅</span><span class={styles.infoVal}>Since {c().createdAt}</span></div>
              </div>

            </aside>

            {/* ── Main: tabbed content ── */}
            <div class={styles.main}>
              <div class={styles.tabBar}>
                <For each={TABS}>
                  {(tab) => (
                    <button
                      class={`${styles.tab} ${activeTab() === tab.id ? styles.tabActive : ""}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                      <Show when={tab.badge && tab.badge() > 0}>
                        <span class={styles.tabBadge}>{tab.badge?.()}</span>
                      </Show>
                    </button>
                  )}
                </For>
              </div>

              <div class={styles.tabContent}>
                <Show when={activeTab() === "overview"}>
                  <div class={styles.scrollPane}><OverviewTab customer={c()} /></div>
                </Show>
                <Show when={activeTab() === "deals"}>
                  <DealsTab customer={c()} />
                </Show>
                <Show when={activeTab() === "cylinders"}>
                  <CylindersTab customer={c()} />
                </Show>
              </div>
            </div>
          </div>
        </>
      )}
    </Show>
  );
}
