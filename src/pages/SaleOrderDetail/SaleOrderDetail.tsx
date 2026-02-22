import { Button } from "../../blocks/Button/Button";
import { Card } from "../../blocks/Card/Card";
import { DataTable, TotalsRow, TotalsFooter } from "../../blocks/DataTable/DataTable";
import { StatusBadge, Tag } from "../../blocks/StatusBadge/StatusBadge";
import { Breadcrumb } from "../../blocks/Breadcrumb/Breadcrumb";
import { Stepper } from "../../blocks/Stepper/Stepper";
import { PageHeader } from "../../layouts/PageHeader/PageHeader";
import { setCurrentView } from "../../store/app.store";
import { fmt, padIndex } from "../../utils/fmt";
import styles from "./SaleOrderDetail.module.css";

/* Static data for the detail view — in a real app this would come from props/context */
const ORDER = {
  id:       "SO-2024-0892",
  customer: "Acme Corporation",
  rep:      "Jamie Dawson",
  created:  "Nov 20, 2024",
  delivery: "Nov 28, 2024",
  shipping: "Express (2–3 days)",
  warehouse:"WH-A: Main",
  terms:    "Net 30",
  priceList:"Enterprise — USD",
  shipTo:   "123 Main St, New York, NY 10001",
  notes:    "Customer requested express delivery — items needed for product launch Dec 1st. Confirm packing slip includes all items on line 04 in anti-static packaging.",
};

const ORDER_LINES = [
  { id: "1", idx: 0, product: '27" 4K IPS Monitor',   sku: "MON-27-4K",    qty: 5,  price: 349.00, disc: 10, tax: "8%" },
  { id: "2", idx: 1, product: "M.2 SSD 1TB NVMe",      sku: "SSD-M2-1TB",   qty: 10, price: 89.99,  disc: 0,  tax: "8%" },
  { id: "3", idx: 2, product: "DDR5 RAM 32GB Kit",      sku: "RAM-DDR5-32G", qty: 8,  price: 124.50, disc: 5,  tax: "8%" },
  { id: "4", idx: 3, product: "RTX 4070 12GB GDDR6X",  sku: "GPU-RTX-4070", qty: 2,  price: 599.00, disc: 0,  tax: "8%" },
  { id: "5", idx: 4, product: "USB-C Cable 2m 100W",    sku: "CAB-USB-C-2M", qty: 20, price: 12.99,  disc: 0,  tax: "8%" },
];

const STEPS = [
  { label: "Draft",      status: "done"    as const },
  { label: "Confirmed",  status: "done"    as const },
  { label: "Processing", status: "active"  as const },
  { label: "Shipped",    status: "pending" as const },
  { label: "Delivered",  status: "pending" as const },
];

const lineColumns = [
  {
    key: "idx", header: "#", width: "32px",
    render: (_: any, i: number) => <span class={styles.mono}>{padIndex(i)}</span>,
  },
  {
    key: "product", header: "Product",
    render: (r: any) => (
      <div>
        <div class={styles.productName}>{r.product}</div>
        <div class={styles.productSku}>{r.sku}</div>
      </div>
    ),
  },
  {
    key: "qty", header: "Qty", align: "right" as const, width: "48px",
    render: (r: any) => <span class={styles.mono}>{r.qty}</span>,
  },
  {
    key: "price", header: "Price", align: "right" as const, width: "80px",
    render: (r: any) => <span class={styles.mono}>{fmt(r.price)}</span>,
  },
  {
    key: "disc", header: "Disc", align: "right" as const, width: "50px",
    render: (r: any) => r.disc
      ? <span class={styles.discLabel}>{r.disc}%</span>
      : <span class={styles.muted}>—</span>,
  },
  {
    key: "tax", header: "Tax", align: "right" as const, width: "28px",
    render: (r: any) => <span class={styles.muted}>{r.tax}</span>,
  },
  {
    key: "subtotal", header: "Subtotal", align: "right" as const, width: "88px",
    render: (r: any) => (
      <span class={`${styles.mono} ${styles.strong}`}>
        {fmt(r.qty * r.price * (1 - r.disc / 100))}
      </span>
    ),
  },
];

export function SaleOrderDetail() {
  return (
    <>
      <PageHeader
        left={
          <Breadcrumb
            items={[
              { label: "Orders", onClick: () => setCurrentView("create") },
              { label: ORDER.id },
            ]}
          />
        }
        right={
          <>
            <StatusBadge status="processing" />
            <Button size="sm" variant="ghost">⎙ Print</Button>
            <Button variant="default">✉ Email</Button>
            <Button variant="success">⊕ Invoice</Button>
            <Button variant="danger">Cancel</Button>
          </>
        }
      />

      <div class={styles.scrollArea}>

        {/* Record Hero — sticky */}
        <div class={styles.hero}>
          <div class={styles.heroTop}>
            <div class={styles.heroLeft}>
              <div class={styles.heroId}>
                <span class={styles.orderId}>{ORDER.id}</span>
                <Tag variant="blue">EXPRESS</Tag>
              </div>
              <div class={styles.heroMeta}>
                <span>Customer: <strong>{ORDER.customer}</strong></span>
                <span>Rep: <strong>{ORDER.rep}</strong></span>
                <span>Created: <strong>{ORDER.created}</strong></span>
                <span>Delivery: <strong>{ORDER.delivery}</strong></span>
              </div>
            </div>
            <div class={styles.heroActions}>
              <Button size="sm" variant="ghost" onClick={() => setCurrentView("create")}>
                ✏ Edit
              </Button>
              <Button size="sm" variant="ghost">···</Button>
            </div>
          </div>
          <Stepper steps={STEPS} />
        </div>

        {/* Content */}
        <div class={styles.contentStack}>

          {/* Order Details info grid */}
          <Card title="Order Details" noPadding>
            <div class={styles.infoGrid}>
              <div class={styles.infoCell}>
                <div class={styles.infoCellLabel}>Customer</div>
                <div class={`${styles.infoCellValue} ${styles.link}`}>{ORDER.customer}</div>
              </div>
              <div class={styles.infoCell}>
                <div class={styles.infoCellLabel}>Price List</div>
                <div class={`${styles.infoCellValue} ${styles.muted}`}>{ORDER.priceList}</div>
              </div>
              <div class={styles.infoCell}>
                <div class={styles.infoCellLabel}>Payment Terms</div>
                <div class={`${styles.infoCellValue} ${styles.muted}`}>{ORDER.terms}</div>
              </div>
              <div class={styles.infoCell}>
                <div class={styles.infoCellLabel}>Ship-to</div>
                <div class={`${styles.infoCellValue} ${styles.muted}`}>{ORDER.shipTo}</div>
              </div>
              <div class={styles.infoCell}>
                <div class={styles.infoCellLabel}>Shipping</div>
                <div class={`${styles.infoCellValue} ${styles.muted}`}>{ORDER.shipping}</div>
              </div>
              <div class={styles.infoCell}>
                <div class={styles.infoCellLabel}>Warehouse</div>
                <div class={`${styles.infoCellValue} ${styles.muted}`}>{ORDER.warehouse}</div>
              </div>
            </div>
          </Card>

          {/* Order Lines */}
          <Card
            noPadding
            title="Order Lines"
            subtitle="5 items"
            headerRight={<Tag variant="green">All In Stock</Tag>}
          >
            <DataTable
              columns={lineColumns as any}
              rows={ORDER_LINES}
              getRowKey={(r) => r.id}
              minWidth="620px"
              footer={
                <TotalsFooter>
                  <TotalsRow label="Subtotal" value="$4,873.20" />
                  <TotalsRow label="Discount" value="−$237.45" valueColor="var(--amber-11)" />
                  <TotalsRow label="Tax (8%)" value="$371.02" />
                  <TotalsRow label="Shipping" value="$45.00" />
                  <TotalsRow label="Total" value="$5,051.77" grand />
                </TotalsFooter>
              }
            />
          </Card>

          {/* Notes */}
          <Card title="Internal Notes">
            <p class={styles.noteText}>{ORDER.notes}</p>
          </Card>

        </div>
      </div>
    </>
  );
}
