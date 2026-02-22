import { For } from "solid-js";
import { StatusBadge } from "../../../blocks/StatusBadge/StatusBadge";
import { Card } from "../../../blocks/Card/Card";
import {
  Customer,
  getDealsForCustomer, getCylindersForCustomer, getActivitiesForCustomer,
} from "../../../store/customer.store";
import { fmt } from "../../../utils/fmt";
import styles from "./OverviewTab.module.css";

const DEAL_STATUS_MAP: Record<string, any> = {
  draft: "draft", confirmed: "confirmed", processing: "processing",
  shipped: "shipped", delivered: "delivered", cancelled: "cancelled",
};

interface OverviewTabProps { customer: Customer; }

export function OverviewTab(props: OverviewTabProps) {
  const allDeals      = () => getDealsForCustomer(props.customer.id);
  const allCylinders  = () => getCylindersForCustomer(props.customer.id);
  const allActivities = () => getActivitiesForCustomer(props.customer.id);

  const totalRevenue = () => allDeals().reduce((s, d) => s + d.amount, 0);
  const openDeals    = () => allDeals().filter(d => !["delivered","cancelled"].includes(d.status)).length;
  const activeCyls   = () => allCylinders().filter(c => c.status !== "archived").length;
  const upcoming     = () => allActivities().filter(a => a.status !== "done").length;

  const recentDeals      = () => allDeals().slice(0, 3);
  const recentCylinders  = () => allCylinders().filter(c => c.status !== "archived").slice(0, 3);

  return (
    <div class={styles.overview}>

      {/* KPI cards */}
      <div class={styles.kpiRow}>
        <div class={styles.kpi}>
          <div class={styles.kpiLabel}>Total Revenue</div>
          <div class={styles.kpiValue}>{fmt(totalRevenue())}</div>
        </div>
        <div class={styles.kpi}>
          <div class={styles.kpiLabel}>Open Orders</div>
          <div class={styles.kpiValue}>{openDeals()}</div>
        </div>
        <div class={styles.kpi}>
          <div class={styles.kpiLabel}>Active Cylinders</div>
          <div class={styles.kpiValue}>{activeCyls()}</div>
        </div>
        <div class={styles.kpi}>
          <div class={styles.kpiLabel}>Upcoming Activities</div>
          <div class={styles.kpiValue}>{upcoming()}</div>
        </div>
      </div>

      {/* Recent Deals */}
      <Card title="Recent Orders" noPadding>
        <table class={styles.miniTable}>
          <thead>
            <tr>
              <th>Order</th><th>Date</th>
              <th class={styles.r}>Amount</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            <For each={recentDeals()} fallback={
              <tr><td colspan="4" class={styles.empty}>No orders yet</td></tr>
            }>
              {(d) => (
                <tr class={styles.miniTr}>
                  <td class={`${styles.miniTd} ${styles.mono}`}>{d.orderNo}</td>
                  <td class={`${styles.miniTd} ${styles.muted}`}>{d.date}</td>
                  <td class={`${styles.miniTd} ${styles.r} ${styles.mono}`}>{fmt(d.amount)}</td>
                  <td class={styles.miniTd}>
                    <StatusBadge status={DEAL_STATUS_MAP[d.status]} label={d.status.charAt(0).toUpperCase() + d.status.slice(1)} />
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </Card>

      {/* Recent cylinders */}
      <Card title="Active Cylinders" noPadding>
        <table class={styles.miniTable}>
          <thead>
            <tr>
              <th>Cylinder ID</th><th>Design</th>
              <th class={styles.r}>Colors</th>
              <th class={styles.r}>W × Repeat</th>
              <th>Location</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            <For each={recentCylinders()} fallback={
              <tr><td colspan="6" class={styles.empty}>No cylinders registered</td></tr>
            }>
              {(c) => (
                <tr class={styles.miniTr}>
                  <td class={`${styles.miniTd} ${styles.mono}`}>{c.cylinderId}</td>
                  <td class={styles.miniTd}>{c.design}</td>
                  <td class={`${styles.miniTd} ${styles.r} ${styles.mono}`}>{c.colors}</td>
                  <td class={`${styles.miniTd} ${styles.r} ${styles.mono}`}>{c.widthMm} × {c.repeatMm}</td>
                  <td class={`${styles.miniTd} ${styles.muted}`}>{c.location}</td>
                  <td class={styles.miniTd}>
                    <span class={`${styles.cylStatus} ${styles[`cylStatus--${c.status}`]}`}>{c.status}</span>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
