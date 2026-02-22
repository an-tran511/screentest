import { For, JSX } from "solid-js";
import styles from "./DataTable.module.css";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right" | "center";
  width?: string;
  minWidth?: string;
  render: (row: T, index: number) => JSX.Element;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T, index: number) => string;
  footer?: JSX.Element;
  minWidth?: string;
}

/**
 * DataTable
 * 
 * Generic table with typed columns and rows.
 * Sticky headers, 34px row height, 12px mono for number cells.
 * 
 * Usage:
 *   <DataTable
 *     columns={cols}
 *     rows={lines}
 *     getRowKey={(r) => r.id}
 *     footer={<TotalsFooter />}
 *   />
 */
export function DataTable<T>(props: DataTableProps<T>) {
  return (
    <div class={styles.wrapper}>
      <div class={styles.scroll} style={{ "min-width": props.minWidth }}>
        <table class={styles.table}>
          <thead>
            <tr>
              <For each={props.columns}>
                {(col) => (
                  <th
                    class={`${styles.th} ${col.align === "right" ? styles.right : ""}`}
                    style={{
                      width: col.width,
                      "min-width": col.minWidth,
                    }}
                  >
                    {col.header}
                  </th>
                )}
              </For>
            </tr>
          </thead>
          <tbody>
            <For each={props.rows}>
              {(row, index) => (
                <tr class={styles.tr} key={props.getRowKey(row, index())}>
                  <For each={props.columns}>
                    {(col) => (
                      <td
                        class={`${styles.td} ${col.align === "right" ? styles.right : ""}`}
                      >
                        {col.render(row, index())}
                      </td>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
      {props.footer && (
        <div class={styles.footer}>{props.footer}</div>
      )}
    </div>
  );
}

/* ── TotalsRow ────────────────────────────────────────── */

interface TotalsRowProps {
  label: string;
  value: string;
  grand?: boolean;
  valueColor?: string;
}

export function TotalsRow(props: TotalsRowProps) {
  return (
    <div class={`${styles.totalsRow} ${props.grand ? styles.totalsRowGrand : ""}`}>
      <span class={styles.totalsLabel}>{props.label}</span>
      <span
        class={styles.totalsValue}
        style={{ color: props.valueColor }}
      >
        {props.value}
      </span>
    </div>
  );
}

export function TotalsFooter(props: { children: JSX.Element }) {
  return (
    <div class={styles.totalsFooter}>
      <div class={styles.totalsTable}>{props.children}</div>
    </div>
  );
}
