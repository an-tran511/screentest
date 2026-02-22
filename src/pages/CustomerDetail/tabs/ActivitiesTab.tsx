import { createSignal, For, Show } from "solid-js";
import { createStore } from "solid-js/store";
import { Button } from "../../../blocks/Button/Button";
import { Field, FieldInput, FieldSelect, FieldTextarea } from "../../../blocks/Field/Field";
import { Modal } from "../../../blocks/Modal/Modal";
import {
  Customer, Activity, ActivityType, ActivityStatus,
  getActivitiesForCustomer, addActivity, markActivityDone,
} from "../../../store/customer.store";
import styles from "./ActivitiesTab.module.css";

const TYPE_ICONS: Record<ActivityType, string> = {
  call: "📞", meeting: "📅", email: "✉", task: "✓",
};

const TYPE_LABELS: Record<ActivityType, string> = {
  call: "Call", meeting: "Meeting", email: "Email", task: "Task",
};

const STATUS_ORDER: ActivityStatus[] = ["overdue", "upcoming", "done"];

interface LogActivityForm {
  type: ActivityType; title: string;
  dueDate: string; dueTime: string;
  assignedTo: string; notes: string;
}

const EMPTY_FORM: LogActivityForm = {
  type: "call", title: "", dueDate: "", dueTime: "",
  assignedTo: "Jamie Dawson", notes: "",
};

const REPS = ["Jamie Dawson", "Marcus Rivera", "Maria Kim"];

interface ActivitiesTabProps { customer: Customer; }

export function ActivitiesTab(props: ActivitiesTabProps) {
  const [modalOpen, setModalOpen] = createSignal(false);
  const [form, setForm] = createStore<LogActivityForm>({ ...EMPTY_FORM });

  const set = (f: keyof LogActivityForm) => (e: Event) =>
    setForm(f, (e.target as HTMLInputElement).value as any);

  const activities = () => {
    const all = getActivitiesForCustomer(props.customer.id);
    // Sort: overdue first, then upcoming, then done
    return [...all].sort((a, b) =>
      STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)
    );
  };

  const handleLog = () => {
    if (!form.title.trim() || !form.dueDate) return;
    addActivity({
      customerId: props.customer.id,
      type: form.type, title: form.title,
      dueDate: form.dueDate, dueTime: form.dueTime,
      assignedTo: form.assignedTo, status: "upcoming",
      notes: form.notes,
    });
    setForm({ ...EMPTY_FORM });
    setModalOpen(false);
  };

  return (
    <div class={styles.wrap}>
      <div class={styles.header}>
        <span class={styles.heading}>Activities</span>
        <Button size="sm" variant="primary" onClick={() => setModalOpen(true)}>
          + Log Activity
        </Button>
      </div>

      <div class={styles.list}>
        <For each={activities()} fallback={
          <div class={styles.empty}>No activities logged yet.</div>
        }>
          {(a) => (
            <div class={`${styles.item} ${styles[`item--${a.status}`]}`}>
              <div class={`${styles.typeIcon} ${styles[`typeIcon--${a.type}`]}`}>
                {TYPE_ICONS[a.type]}
              </div>
              <div class={styles.itemBody}>
                <div class={styles.itemTitle}>{a.title}</div>
                <div class={styles.itemMeta}>
                  <span class={`${styles.typeLabel} ${styles[`typeLabel--${a.type}`]}`}>
                    {TYPE_LABELS[a.type]}
                  </span>
                  <span class={styles.dot}>·</span>
                  <span>{a.dueDate}{a.dueTime ? ` · ${a.dueTime}` : ""}</span>
                  <span class={styles.dot}>·</span>
                  <span>{a.assignedTo}</span>
                </div>
                <Show when={a.notes}>
                  <div class={styles.itemNotes}>{a.notes}</div>
                </Show>
              </div>
              <div class={styles.itemRight}>
                <span class={`${styles.statusBadge} ${styles[`statusBadge--${a.status}`]}`}>
                  {a.status}
                </span>
                <Show when={a.status !== "done"}>
                  <Button size="xs" variant="ghost" onClick={() => markActivityDone(a.id)}>
                    ✓ Done
                  </Button>
                </Show>
              </div>
            </div>
          )}
        </For>
      </div>

      {/* Log Activity Modal */}
      <Modal
        open={modalOpen()}
        onClose={() => setModalOpen(false)}
        title="Log Activity"
        subtitle={`For ${props.customer.name}`}
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" size="lg" onClick={handleLog}>Save Activity</Button>
          </>
        }
      >
        <div class={styles.form}>
          <div class={styles.formRow}>
            <Field label="Type">
              <FieldSelect value={form.type} onChange={set("type")}>
                {(["call","meeting","email","task"] as ActivityType[]).map(t =>
                  <option value={t}>{TYPE_LABELS[t]}</option>
                )}
              </FieldSelect>
            </Field>
            <Field label="Assigned To">
              <FieldSelect value={form.assignedTo} onChange={set("assignedTo")}>
                {REPS.map(r => <option value={r}>{r}</option>)}
              </FieldSelect>
            </Field>
          </div>
          <Field label="Title" required>
            <FieldInput
              placeholder="e.g. Quarterly review call"
              value={form.title}
              onInput={set("title")}
            />
          </Field>
          <div class={styles.formRow}>
            <Field label="Due Date" required>
              <FieldInput type="date" value={form.dueDate} onInput={set("dueDate")} />
            </Field>
            <Field label="Time">
              <FieldInput type="time" value={form.dueTime} onInput={set("dueTime")} />
            </Field>
          </div>
          <Field label="Notes">
            <FieldTextarea
              placeholder="Add context or agenda…"
              rows={3}
              value={form.notes}
              onInput={set("notes")}
            />
          </Field>
        </div>
      </Modal>
    </div>
  );
}
