import { createMemo, For } from "solid-js";
import { Button } from "../../blocks/Button/Button";
import { Card } from "../../blocks/Card/Card";
import { Field, FieldInput, FieldSelect, FieldTextarea, CellInput, CellSelect } from "../../blocks/Field/Field";
import { StatusBadge } from "../../blocks/StatusBadge/StatusBadge";
import { Breadcrumb } from "../../blocks/Breadcrumb/Breadcrumb";
import { DataTable, TotalsRow, TotalsFooter } from "../../blocks/DataTable/DataTable";
import { PageHeader } from "../../layouts/PageHeader/PageHeader";
import {
  lines, addLine, removeLine, updateLine, lineSubtotal, orderTotals,
} from "../../store/app.store";
import { setCurrentView } from "../../store/app.store";
import { PRODUCTS } from "../../store/modules.data";
import { fmt, padIndex } from "../../utils/fmt";
import styles from "./SaleOrderCreate.module.css";

export function SaleOrderCreate() {
  const totals = createMemo(() => orderTotals());

  const handleConfirm = () => setCurrentView("detail");

  /* ── Column definitions for OrderLines DataTable ── */
  const lineColumns = [
    {
      key: "idx",
      header: "#",
      width: "32px",
      render: (_: any, i: number) => (
        <span class={styles.mono}>{padIndex(i)}</span>
      ),
    },
    {
      key: "product",
      header: "Product",
      minWidth: "180px",
      render: (row: any) => (
        <CellSelect
          value={row.product}
          onChange={(e) => {
            const opt = (e.currentTarget as HTMLSelectElement).selectedOptions[0];
            updateLine(row.id, "product", opt.value);
            updateLine(row.id, "sku",     opt.dataset.sku    ?? "");
            updateLine(row.id, "price",   parseFloat(opt.dataset.price ?? "0") || 0);
          }}
        >
          <option value="">Select…</option>
          <For each={PRODUCTS}>
            {(p) => (
              <option
                value={p.name}
                data-sku={p.sku}
                data-price={p.price}
                selected={p.name === row.product}
              >
                {p.name}
              </option>
            )}
          </For>
        </CellSelect>
      ),
    },
    {
      key: "sku",
      header: "SKU",
      width: "80px",
      render: (row: any) => (
        <CellInput value={row.sku} readOnly style={{ color: "var(--gray-8)" }} />
      ),
    },
    {
      key: "qty",
      header: "Qty",
      align: "right" as const,
      width: "54px",
      render: (row: any) => (
        <CellInput
          type="number"
          min="1"
          value={row.qty}
          onInput={(e) => updateLine(row.id, "qty", e.currentTarget.value)}
          style={{ "text-align": "right" }}
        />
      ),
    },
    {
      key: "price",
      header: "Price",
      align: "right" as const,
      width: "80px",
      render: (row: any) => (
        <CellInput
          type="number"
          step="0.01"
          value={row.price.toFixed(2)}
          onInput={(e) => updateLine(row.id, "price", e.currentTarget.value)}
          style={{ "text-align": "right" }}
        />
      ),
    },
    {
      key: "disc",
      header: "Disc %",
      align: "right" as const,
      width: "52px",
      render: (row: any) => (
        <CellInput
          type="number"
          min="0"
          max="100"
          value={row.disc}
          onInput={(e) => updateLine(row.id, "disc", e.currentTarget.value)}
          style={{ "text-align": "right" }}
        />
      ),
    },
    {
      key: "tax",
      header: "Tax",
      align: "right" as const,
      width: "30px",
      render: () => <span class={styles.taxLabel}>8%</span>,
    },
    {
      key: "subtotal",
      header: "Subtotal",
      align: "right" as const,
      width: "88px",
      render: (row: any) => (
        <span class={styles.subtotalValue}>
          {fmt(lineSubtotal(row))}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      width: "28px",
      render: (row: any) => (
        <button
          class={styles.deleteBtn}
          onClick={() => removeLine(row.id)}
          aria-label={`Remove line ${row.product || "item"}`}
        >
          ✕
        </button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        left={
          <Breadcrumb
            items={[
              { label: "Sales" },
              { label: "Orders" },
              { label: "New Order" },
            ]}
          />
        }
        right={
          <>
            <StatusBadge status="draft" />
            <Button variant="ghost">✕ Discard</Button>
            <Button variant="default" onClick={handleConfirm}>Save Draft</Button>
            <Button size="lg" variant="primary" onClick={handleConfirm}>
              ✓ Confirm Order
            </Button>
          </>
        }
      />

      <div class={styles.scrollArea}>
        <div class={styles.contentStack}>

          {/* Order Info */}
          <Card title="Order Information" subtitle="SO-#### on confirm">
            <div class={styles.grid3} style={{ "margin-bottom": "14px" }}>
              <Field label="Customer" required>
                <FieldSelect>
                  <option>Acme Corporation</option>
                  <option>TechVentures Ltd</option>
                  <option>Global Systems Inc</option>
                </FieldSelect>
              </Field>
              <Field label="Order Date" required>
                <FieldInput type="date" value="2024-11-20" />
              </Field>
              <Field label="Delivery Date">
                <FieldInput type="date" value="2024-11-28" />
              </Field>
            </div>
            <div class={styles.grid3}>
              <Field label="Sales Rep">
                <FieldSelect>
                  <option>Jamie Dawson</option>
                  <option>Marcus Rivera</option>
                  <option>Maria Kim</option>
                </FieldSelect>
              </Field>
              <Field label="Price List">
                <FieldSelect>
                  <option>Standard — USD</option>
                  <option>Enterprise — USD</option>
                </FieldSelect>
              </Field>
              <Field label="Payment Terms">
                <FieldSelect>
                  <option>Net 30</option>
                  <option>Net 60</option>
                  <option>Immediate</option>
                </FieldSelect>
              </Field>
            </div>
          </Card>

          {/* Shipping */}
          <Card title="Shipping & Delivery">
            <div class={styles.grid2} style={{ "margin-bottom": "14px" }}>
              <Field label="Ship-to Address">
                <FieldSelect>
                  <option>123 Main St, New York, NY 10001</option>
                  <option>456 Oak Ave, San Francisco, CA 94102</option>
                </FieldSelect>
              </Field>
              <Field label="Shipping Method">
                <FieldSelect>
                  <option>Standard Ground (5–7 days)</option>
                  <option selected>Express (2–3 days)</option>
                  <option>Overnight</option>
                </FieldSelect>
              </Field>
            </div>
            <div class={styles.grid2}>
              <Field label="Warehouse">
                <FieldSelect>
                  <option>WH-A: Main Warehouse</option>
                  <option>WH-B: East Coast</option>
                </FieldSelect>
              </Field>
              <Field label="Carrier Reference">
                <FieldInput type="text" placeholder="Tracking / PRO number…" />
              </Field>
            </div>
          </Card>

          {/* Order Lines */}
          <Card
            noPadding
            title="Order Lines"
            subtitle={`${lines.length} line${lines.length !== 1 ? "s" : ""}`}
            headerRight={
              <>
                <Button size="sm" variant="ghost" onClick={addLine}>+ Add Line</Button>
                <Button size="sm" variant="ghost">⊕ Import</Button>
              </>
            }
          >
            <DataTable
              columns={lineColumns as any}
              rows={lines}
              getRowKey={(r) => r.id}
              minWidth="680px"
              footer={
                <TotalsFooter>
                  <TotalsRow label="Subtotal" value={fmt(totals().subtotal)} />
                  <TotalsRow label="Discount" value={`−${fmt(totals().discount)}`} valueColor="var(--amber-11)" />
                  <TotalsRow label="Tax (8%)" value={fmt(totals().tax)} />
                  <TotalsRow label="Shipping" value={fmt(totals().shipping)} />
                  <TotalsRow label="Total" value={fmt(totals().total)} grand />
                </TotalsFooter>
              }
            />
          </Card>

          {/* Notes */}
          <Card title="Internal Notes">
            <Field label="Note">
              <FieldTextarea placeholder="Visible to internal team only…" />
            </Field>
          </Card>

        </div>
      </div>

      {/* Action bar */}
      <div class={styles.actionBar}>
        <Button size="sm" variant="ghost">⬡ Attach</Button>
        <Button size="sm" variant="ghost">✉ Send Quote</Button>
        <div class={styles.actionBarRight}>
          <Button variant="danger">✕ Discard</Button>
          <Button variant="default" onClick={handleConfirm}>Save Draft</Button>
          <Button size="lg" variant="primary" onClick={handleConfirm}>
            ✓ Confirm Order
          </Button>
        </div>
      </div>
    </>
  );
}
