import { For } from "solid-js";
import { Button } from "../../../blocks/Button/Button";
import { StatusBadge } from "../../../blocks/StatusBadge/StatusBadge";
import { Customer, getDealsForCustomer } from "../../../store/customer.store";
import { fmt } from "../../../utils/fmt";
import styles from "./DealsTab.module.css";

const STATUS_MAP: Record<string, any> = {
  draft: "draft", confirmed: "confirmed", processing: "processing",
  shipped: "shipped", delivered: "delivered", cancelled: "cancelled",
};

interface DealsTabProps { customer: Customer; }

export function DealsTab(props: DealsTabProps) {
  const deals = () => getDealsForCustomer(props.customer.id);
  const total = () => deals().reduce((s, d) => s + d.amount, 0);

  return (
    <div class={styles.wrap}>
      <div class={styles.header}>
        <div>
          <span class={styles.heading}>Sales Orders</span>
          <span class={styles.sub}>{deals().length} orders · {fmt(total())} total</span>
        </div>
        <Button size="sm" variant="default">+ New Order</Button>
      </div>

      <div class={styles.tableWrap}>
        <table class={styles.table}>
          <thead>
            <tr>
              <th class={styles.th}>Order No.</th>
              <th class={styles.th}>Order Date</th>
              <th class={styles.th}>Delivery</th>
              <th class={styles.th}>Items</th>
              <th class={`${styles.th} ${styles.r}`}>Amount</th>
              <th class={styles.th}>Rep</th>
              <th class={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            <For each={deals()} fallback={
              <tr><td colspan="7" class={styles.empty}>No orders for this customer yet.</td></tr>
            }>
              {(d) => (
                <tr class={styles.tr}>
                  <td class={`${styles.td} ${styles.mono} ${styles.link}`}>{d.orderNo}</td>
                  <td class={`${styles.td} ${styles.muted}`}>{d.date}</td>
                  <td class={`${styles.td} ${styles.muted}`}>{d.deliveryDate}</td>
                  <td class={`${styles.td} ${styles.mono}`}>{d.items}</td>
                  <td class={`${styles.td} ${styles.r} ${styles.mono} ${styles.strong}`}>{fmt(d.amount)}</td>
                  <td class={`${styles.td} ${styles.muted}`}>{d.rep}</td>
                  <td class={styles.td}>
                    <StatusBadge
                      status={STATUS_MAP[d.status]}
                      label={d.status.charAt(0).toUpperCase() + d.status.slice(1)}
                    />
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
    </div>
  );
}
