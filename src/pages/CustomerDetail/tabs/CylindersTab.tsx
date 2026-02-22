import { createSignal, For, Show } from "solid-js";
import { Button } from "../../../blocks/Button/Button";
import { Customer, getCylindersForCustomer, PrintingCylinder } from "../../../store/customer.store";
import styles from "./CylindersTab.module.css";

const STATUS_LABEL: Record<string, string> = {
  active: "Available", "in-use": "On Press", archived: "Archived",
};

interface CylindersTabProps { customer: Customer; }

export function CylindersTab(props: CylindersTabProps) {
  const [filterStatus, setFilterStatus] = createSignal<string>("all");
  const [expanded, setExpanded] = createSignal<string | null>(null);

  const cylinders = () => {
    const all = getCylindersForCustomer(props.customer.id);
    if (filterStatus() === "all") return all;
    return all.filter(c => c.status === filterStatus());
  };

  const toggle = (id: string) => setExpanded(e => e === id ? null : id);

  return (
    <div class={styles.wrap}>
      {/* Header */}
      <div class={styles.header}>
        <div>
          <span class={styles.heading}>Printing Cylinders</span>
          <span class={styles.sub}>{getCylindersForCustomer(props.customer.id).length} total</span>
        </div>
        <div class={styles.headerActions}>
          <div class={styles.filters}>
            {(["all", "in-use", "active", "archived"] as const).map(s => (
              <button
                class={`${styles.filterBtn} ${filterStatus() === s ? styles.filterBtnActive : ""}`}
                onClick={() => setFilterStatus(s)}
              >
                {s === "all" ? "All" : STATUS_LABEL[s]}
              </button>
            ))}
          </div>
          <Button size="sm" variant="default">+ Register Cylinder</Button>
        </div>
      </div>

      {/* Table */}
      <div class={styles.tableWrap}>
        <table class={styles.table}>
          <thead>
            <tr>
              <th class={styles.th} style={{ width: "24px" }}></th>
              <th class={styles.th}>Cylinder ID</th>
              <th class={styles.th}>Design / Artwork</th>
              <th class={`${styles.th} ${styles.r}`}>Colors</th>
              <th class={`${styles.th} ${styles.r}`}>Width (mm)</th>
              <th class={`${styles.th} ${styles.r}`}>Repeat (mm)</th>
              <th class={styles.th}>Location</th>
              <th class={styles.th}>Status</th>
              <th class={styles.th}>Last Used</th>
            </tr>
          </thead>
          <tbody>
            <For each={cylinders()} fallback={
              <tr><td colspan="9" class={styles.empty}>No cylinders match filter.</td></tr>
            }>
              {(c) => (
                <>
                  <tr
                    class={`${styles.tr} ${expanded() === c.id ? styles.trExpanded : ""}`}
                    onClick={() => toggle(c.id)}
                  >
                    <td class={styles.td}>
                      <span class={`${styles.expandIcon} ${expanded() === c.id ? styles.expandIconOpen : ""}`}>›</span>
                    </td>
                    <td class={`${styles.td} ${styles.mono} ${styles.strong}`}>{c.cylinderId}</td>
                    <td class={styles.td}>
                      <span class={styles.designName}>{c.design}</span>
                    </td>
                    <td class={`${styles.td} ${styles.r}`}>
                      <div class={styles.colorDots}>
                        {Array.from({ length: Math.min(c.colors, 10) }).map((_, i) => (
                          <span class={styles.colorDot} style={{ opacity: String(1 - i * 0.08) }} />
                        ))}
                        <span class={styles.colorCount}>{c.colors}</span>
                      </div>
                    </td>
                    <td class={`${styles.td} ${styles.r} ${styles.mono}`}>{c.widthMm}</td>
                    <td class={`${styles.td} ${styles.r} ${styles.mono}`}>{c.repeatMm}</td>
                    <td class={styles.td}>
                      <div class={styles.location}>
                        <span class={styles.locationIcon}>📍</span>
                        <span class={styles.locationText}>{c.location}</span>
                      </div>
                    </td>
                    <td class={styles.td}>
                      <span class={`${styles.statusChip} ${styles[`statusChip--${c.status}`]}`}>
                        {STATUS_LABEL[c.status]}
                      </span>
                    </td>
                    <td class={`${styles.td} ${styles.muted}`}>{c.lastUsed}</td>
                  </tr>

                  {/* Expanded row — notes + full spec */}
                  <Show when={expanded() === c.id}>
                    <tr class={styles.expandedRow}>
                      <td colspan="9">
                        <div class={styles.expandedContent}>
                          <div class={styles.expandedGrid}>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Cylinder ID</div>
                              <div class={styles.specValue}>{c.cylinderId}</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Design Name</div>
                              <div class={styles.specValue}>{c.design}</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Print Colors</div>
                              <div class={styles.specValue}>{c.colors} colors</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Width</div>
                              <div class={styles.specValue}>{c.widthMm} mm</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Repeat</div>
                              <div class={styles.specValue}>{c.repeatMm} mm</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Warehouse Location</div>
                              <div class={styles.specValue}>{c.location}</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Status</div>
                              <div class={styles.specValue}>{STATUS_LABEL[c.status]}</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Created</div>
                              <div class={styles.specValue}>{c.createdAt}</div>
                            </div>
                            <div class={styles.specGroup}>
                              <div class={styles.specLabel}>Last Used</div>
                              <div class={styles.specValue}>{c.lastUsed || "—"}</div>
                            </div>
                          </div>
                          <Show when={c.notes}>
                            <div class={styles.notesRow}>
                              <span class={styles.specLabel}>Notes</span>
                              <span class={styles.notesText}>{c.notes}</span>
                            </div>
                          </Show>
                          <div class={styles.expandedActions}>
                            <Button size="xs" variant="default">✏ Edit</Button>
                            <Button size="xs" variant="ghost">📋 Print Label</Button>
                            <Button size="xs" variant="ghost">⬡ Attach Design File</Button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </Show>
                </>
              )}
            </For>
          </tbody>
        </table>
      </div>
    </div>
  );
}
