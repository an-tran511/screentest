import { createSignal, For, Show } from "solid-js";
import { createStore } from "solid-js/store";
import { Button } from "../../blocks/Button/Button";
import { Field, FieldInput, FieldSelect, FieldTextarea } from "../../blocks/Field/Field";
import { Modal } from "../../blocks/Modal/Modal";
import {
  Customer, Activity, ActivityType,
  getActivitiesForCustomer, addActivity, markActivityDone,
} from "../../store/customer.store";
import styles from "./CrmActivitiesPanel.module.css";

/* ─── types & constants ─── */
const TYPE_ICON: Record<ActivityType, string> = {
  call: "📞", meeting: "📅", email: "✉", task: "✓",
};
const TYPE_LABEL: Record<ActivityType, string> = {
  call: "Call", meeting: "Meeting", email: "Email", task: "Task",
};
const STATUS_ORDER = ["overdue", "upcoming", "done"] as const;
const REPS = ["Jamie Dawson", "Marcus Rivera", "Maria Kim"];

/* ─── Log-activity form ─── */
interface LogForm {
  type: ActivityType; title: string;
  dueDate: string; dueTime: string;
  assignedTo: string; notes: string;
}
const EMPTY_LOG: LogForm = {
  type: "call", title: "", dueDate: "", dueTime: "",
  assignedTo: "Jamie Dawson", notes: "",
};

/* ─── Send-email form ─── */
interface EmailForm {
  to: string; subject: string; body: string;
}

/* ─── Email detail view (expanded sent email) ─── */
function EmailDetail(props: { activity: Activity; onClose: () => void }) {
  return (
    <div class={styles.emailDetail}>
      <button class={styles.emailDetailBack} onClick={props.onClose}>← Back</button>
      <div class={styles.emailDetailSubject}>{props.activity.emailSubject}</div>
      <div class={styles.emailDetailMeta}>
        <span>To: {props.activity.emailTo}</span>
        <span class={styles.emailDetailDot}>·</span>
        <span>{props.activity.emailSentAt || props.activity.dueDate}</span>
        <span class={styles.emailDetailDot}>·</span>
        <span>{props.activity.assignedTo}</span>
      </div>
      <div class={styles.emailDetailBody}>
        {(props.activity.emailBody || "").split("\n").map(line =>
          line ? <p>{line}</p> : <br />
        )}
      </div>
    </div>
  );
}

/* ─── Main component ─── */
interface Props { customer: Customer; }

export function CrmActivitiesPanel(props: Props) {
  const [logOpen, setLogOpen] = createSignal(false);
  const [emailOpen, setEmailOpen] = createSignal(false);
  const [expandedEmail, setExpandedEmail] = createSignal<Activity | null>(null);

  const [logForm, setLogForm] = createStore<LogForm>({ ...EMPTY_LOG });
  const [emailForm, setEmailForm] = createStore<EmailForm>({
    to: "", subject: "", body: "",
  });

  const setLog = (f: keyof LogForm) => (e: Event) =>
    setLogForm(f, (e.target as HTMLInputElement).value as any);
  const setEmail = (f: keyof EmailForm) => (e: Event) =>
    setEmailForm(f, (e.target as HTMLInputElement).value);

  const activities = () => {
    const all = getActivitiesForCustomer(props.customer.id);
    return [...all].sort((a, b) =>
      STATUS_ORDER.indexOf(a.status as any) - STATUS_ORDER.indexOf(b.status as any)
    );
  };

  const handleLog = () => {
    if (!logForm.title.trim() || !logForm.dueDate) return;
    addActivity({
      customerId: props.customer.id,
      type: logForm.type, title: logForm.title,
      dueDate: logForm.dueDate, dueTime: logForm.dueTime,
      assignedTo: logForm.assignedTo, status: "upcoming",
      notes: logForm.notes,
    });
    setLogForm({ ...EMPTY_LOG });
    setLogOpen(false);
  };

  const handleSendEmail = () => {
    if (!emailForm.subject.trim() || !emailForm.body.trim()) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    addActivity({
      customerId: props.customer.id,
      type: "email",
      title: emailForm.subject,
      dueDate: dateStr, dueTime: "",
      assignedTo: "Jamie Dawson",
      status: "done",
      notes: "",
      emailTo: emailForm.to || props.customer.email,
      emailSubject: emailForm.subject,
      emailBody: emailForm.body,
      emailSentAt: `${dateStr} · ${timeStr}`,
    });
    setEmailForm({ to: "", subject: "", body: "" });
    setEmailOpen(false);
  };

  // If an email is expanded, show detail view
  const expanded = expandedEmail();

  return (
    <div class={styles.panel}>
      <Show when={expanded}>
        {(act) => <EmailDetail activity={act()} onClose={() => setExpandedEmail(null)} />}
      </Show>

      <Show when={!expanded}>
        {/* Action bar */}
        <div class={styles.actionBar}>
          <Button size="xs" variant="default" onClick={() => setLogOpen(true)}>+ Log</Button>
          <Button size="xs" variant="default" onClick={() => {
            setEmailForm({ to: props.customer.email, subject: "", body: "" });
            setEmailOpen(true);
          }}>✉ Email</Button>
        </div>

        {/* Feed */}
        <div class={styles.feed}>
          <For each={activities()} fallback={
            <div class={styles.empty}>No activities yet.<br />Log a call, meeting, or task.</div>
          }>
            {(a) => (
              <div class={`${styles.item} ${styles[`item--${a.status}`]}`}>
                <div class={`${styles.typeChip} ${styles[`typeChip--${a.type}`]}`}>
                  {TYPE_ICON[a.type]}
                </div>
                <div class={styles.itemBody}>
                  {/* Email activities are clickable to expand */}
                  <div
                    class={`${styles.itemTitle} ${a.type === "email" && a.emailBody ? styles.itemTitleLink : ""}`}
                    onClick={() => a.type === "email" && a.emailBody ? setExpandedEmail(a) : undefined}
                  >
                    {a.title}
                  </div>
                  <div class={styles.itemMeta}>
                    <span class={`${styles.typePill} ${styles[`typePill--${a.type}`]}`}>
                      {TYPE_LABEL[a.type]}
                    </span>
                    <span>{a.dueDate}{a.dueTime ? ` · ${a.dueTime}` : ""}</span>
                  </div>
                  <Show when={a.type === "email" && a.emailTo}>
                    <div class={styles.emailTo}>To: {a.emailTo}</div>
                  </Show>
                  <Show when={a.notes && a.type !== "email"}>
                    <div class={styles.itemNotes}>{a.notes}</div>
                  </Show>
                  <Show when={a.type === "email" && a.emailBody}>
                    <div class={styles.emailSnippet} onClick={() => setExpandedEmail(a)}>
                      {(a.emailBody ?? "").slice(0, 80)}{(a.emailBody?.length ?? 0) > 80 ? "…" : ""}
                    </div>
                  </Show>
                </div>
                <div class={styles.itemRight}>
                  <span class={`${styles.statusDot} ${styles[`statusDot--${a.status}`]}`} title={a.status} />
                  <Show when={a.status !== "done"}>
                    <button class={styles.doneBtn} onClick={() => markActivityDone(a.id)} title="Mark done">✓</button>
                  </Show>
                </div>
              </div>
            )}
          </For>
        </div>
      </Show>

      {/* ── Log Activity Modal ── */}
      <Modal
        open={logOpen()}
        onClose={() => setLogOpen(false)}
        title="Log Activity"
        subtitle={props.customer.name}
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setLogOpen(false)}>Cancel</Button>
            <Button variant="primary" size="lg" onClick={handleLog}>Save</Button>
          </>
        }
      >
        <div class={styles.form}>
          <div class={styles.formRow}>
            <Field label="Type">
              <FieldSelect value={logForm.type} onChange={setLog("type")}>
                {(["call","meeting","email","task"] as ActivityType[]).map(t =>
                  <option value={t}>{TYPE_LABEL[t]}</option>
                )}
              </FieldSelect>
            </Field>
            <Field label="Assigned To">
              <FieldSelect value={logForm.assignedTo} onChange={setLog("assignedTo")}>
                {REPS.map(r => <option value={r}>{r}</option>)}
              </FieldSelect>
            </Field>
          </div>
          <Field label="Title" required>
            <FieldInput placeholder="e.g. Quarterly review call" value={logForm.title} onInput={setLog("title")} />
          </Field>
          <div class={styles.formRow}>
            <Field label="Due Date" required>
              <FieldInput type="date" value={logForm.dueDate} onInput={setLog("dueDate")} />
            </Field>
            <Field label="Time">
              <FieldInput type="time" value={logForm.dueTime} onInput={setLog("dueTime")} />
            </Field>
          </div>
          <Field label="Notes">
            <FieldTextarea placeholder="Add context or agenda…" rows={3} value={logForm.notes} onInput={setLog("notes")} />
          </Field>
        </div>
      </Modal>

      {/* ── Send Email Modal ── */}
      <Modal
        open={emailOpen()}
        onClose={() => setEmailOpen(false)}
        title="Send Email"
        subtitle={`To: ${props.customer.name}`}
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setEmailOpen(false)}>Discard</Button>
            <Button variant="primary" size="lg" onClick={handleSendEmail}>Send Email</Button>
          </>
        }
      >
        <div class={styles.form}>
          <Field label="To">
            <FieldInput
              type="email"
              value={emailForm.to}
              onInput={setEmail("to")}
              placeholder="recipient@company.com"
            />
          </Field>
          <Field label="Subject" required>
            <FieldInput
              placeholder="Email subject…"
              value={emailForm.subject}
              onInput={setEmail("subject")}
            />
          </Field>
          <Field label="Body" required>
            <FieldTextarea
              placeholder={`Hi ${props.customer.contacts.find(c => c.isPrimary)?.name?.split(" ")[0] ?? "there"},\n\n`}
              rows={8}
              value={emailForm.body}
              onInput={setEmail("body")}
            />
          </Field>
          <div class={styles.emailNote}>
            Email will be logged as a completed activity automatically.
          </div>
        </div>
      </Modal>
    </div>
  );
}
