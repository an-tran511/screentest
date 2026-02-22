import { createSignal } from "solid-js";
import { createStore } from "solid-js/store";
import { Show } from "solid-js";
import { Button } from "../../blocks/Button/Button";
import { Field, FieldInput, FieldSelect } from "../../blocks/Field/Field";
import { Modal } from "../../blocks/Modal/Modal";
import { createCustomer } from "../../store/customer.store";
import styles from "./CreateCustomerModal.module.css";

interface CreateCustomerModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (id: string) => void;
}

interface FormState {
  name: string; industry: string; status: string;
  phone: string; email: string; website: string;
  street: string; city: string; country: string;
  contactName: string; contactTitle: string;
  contactPhone: string; contactEmail: string;
  assignedTo: string;
}

const EMPTY_FORM: FormState = {
  name: "", industry: "", status: "prospect",
  phone: "", email: "", website: "",
  street: "", city: "", country: "USA",
  contactName: "", contactTitle: "",
  contactPhone: "", contactEmail: "",
  assignedTo: "Jamie Dawson",
};

const INDUSTRIES = [
  "Food & Beverage", "Electronics", "Packaging", "Pharmaceutical",
  "Cosmetics", "Automotive", "Textile", "Other",
];
const REPS = ["Jamie Dawson", "Marcus Rivera", "Maria Kim"];

export function CreateCustomerModal(props: CreateCustomerModalProps) {
  const [form, setForm] = createStore<FormState>({ ...EMPTY_FORM });
  const [logoUrl, setLogoUrl] = createSignal("");

  let fileInputRef: HTMLInputElement | undefined;

  const set = (field: keyof FormState) => (e: Event) =>
    setForm(field, (e.target as HTMLInputElement).value);

  const handleLogoChange = (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogoUrl(ev.target?.result as string ?? "");
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const customer = createCustomer({
      name: form.name, industry: form.industry,
      status: form.status as any,
      phone: form.phone, email: form.email, website: form.website,
      logoUrl: logoUrl(),
      address: { street: form.street, city: form.city, country: form.country },
      assignedTo: form.assignedTo,
      contactName: form.contactName, contactTitle: form.contactTitle,
      contactPhone: form.contactPhone, contactEmail: form.contactEmail,
    });
    setForm({ ...EMPTY_FORM });
    setLogoUrl("");
    props.onCreated?.(customer.id);
    props.onClose();
  };

  const handleClose = () => {
    setForm({ ...EMPTY_FORM });
    setLogoUrl("");
    props.onClose();
  };

  return (
    <Modal
      open={props.open}
      onClose={handleClose}
      title="New Customer"
      subtitle="Create a company account and primary contact"
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" size="lg" onClick={handleSubmit}>
            Create Customer
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} class={styles.form}>

        {/* ── Company ── */}
        <div class={styles.section}>
          <div class={styles.sectionTitle}>Company</div>

          {/* Logo + name row */}
          <div class={styles.logoRow}>
            <button
              type="button"
              class={styles.logoUpload}
              onClick={() => fileInputRef?.click()}
              title="Upload logo"
            >
              <Show when={logoUrl()} fallback={
                <div class={styles.logoPlaceholder}>
                  <span class={styles.logoPlaceholderIcon}>🏢</span>
                  <span class={styles.logoPlaceholderText}>Logo</span>
                </div>
              }>
                <img src={logoUrl()} class={styles.logoPreview} alt="Logo preview" />
              </Show>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleLogoChange}
            />
            <div class={styles.logoFields}>
              <Field label="Company Name" required>
                <FieldInput
                  placeholder="Acme Corporation"
                  value={form.name}
                  onInput={set("name")}
                />
              </Field>
              <Field label="Industry">
                <FieldSelect value={form.industry} onChange={set("industry")}>
                  <option value="">Select industry…</option>
                  {INDUSTRIES.map(i => <option value={i}>{i}</option>)}
                </FieldSelect>
              </Field>
            </div>
          </div>

          <div class={styles.grid3}>
            <Field label="Status">
              <FieldSelect value={form.status} onChange={set("status")}>
                <option value="prospect">Prospect</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </FieldSelect>
            </Field>
            <Field label="Phone">
              <FieldInput type="tel" placeholder="+1 212 555 0100" value={form.phone} onInput={set("phone")} />
            </Field>
            <Field label="Email">
              <FieldInput type="email" placeholder="orders@company.com" value={form.email} onInput={set("email")} />
            </Field>
          </div>
          <div class={styles.grid2}>
            <Field label="Website">
              <FieldInput placeholder="company.com" value={form.website} onInput={set("website")} />
            </Field>
            <Field label="Assigned To">
              <FieldSelect value={form.assignedTo} onChange={set("assignedTo")}>
                {REPS.map(r => <option value={r}>{r}</option>)}
              </FieldSelect>
            </Field>
          </div>
        </div>

        {/* ── Address ── */}
        <div class={styles.section}>
          <div class={styles.sectionTitle}>Address</div>
          <Field label="Street">
            <FieldInput placeholder="123 Main Street" value={form.street} onInput={set("street")} />
          </Field>
          <div class={styles.grid2}>
            <Field label="City / State / Postcode">
              <FieldInput placeholder="New York, NY 10001" value={form.city} onInput={set("city")} />
            </Field>
            <Field label="Country">
              <FieldSelect value={form.country} onChange={set("country")}>
                {["USA","Norway","Singapore","Germany","Japan","Australia","Other"].map(c =>
                  <option value={c}>{c}</option>
                )}
              </FieldSelect>
            </Field>
          </div>
        </div>

        {/* ── Primary Contact ── */}
        <div class={styles.section}>
          <div class={styles.sectionTitle}>
            Primary Contact <span class={styles.sectionOpt}>(optional)</span>
          </div>
          <div class={styles.grid2}>
            <Field label="Name">
              <FieldInput placeholder="Sarah Chen" value={form.contactName} onInput={set("contactName")} />
            </Field>
            <Field label="Title">
              <FieldInput placeholder="Procurement Manager" value={form.contactTitle} onInput={set("contactTitle")} />
            </Field>
          </div>
          <div class={styles.grid2}>
            <Field label="Phone">
              <FieldInput type="tel" placeholder="+1 212 555 0101" value={form.contactPhone} onInput={set("contactPhone")} />
            </Field>
            <Field label="Email">
              <FieldInput type="email" placeholder="s.chen@company.com" value={form.contactEmail} onInput={set("contactEmail")} />
            </Field>
          </div>
        </div>

      </form>
    </Modal>
  );
}
