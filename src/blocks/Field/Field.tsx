import { JSX, Show, splitProps } from "solid-js";
import styles from "./Field.module.css";

interface FieldProps {
  label: string;
  required?: boolean;
  children: JSX.Element;
}

/**
 * Field
 * Wrapper: label + control. Use with FieldInput, FieldSelect, FieldTextarea.
 */
export function Field(props: FieldProps) {
  return (
    <div class={styles.field}>
      <span class={styles.label} aria-hidden="true">
        {props.label}
        <Show when={props.required}>
          <span class={styles.req} aria-label="required"> *</span>
        </Show>
      </span>
      {props.children}
    </div>
  );
}

/* ── FieldInput ────────────────────────────────────────────── */
interface FieldInputProps extends JSX.InputHTMLAttributes<HTMLInputElement> {
  // inherits all native input props (type, value, onInput, etc.)
}

/**
 * FieldInput
 * 
 * Underline input. 30px height (--h-input = --h-md).
 * No border frame — underline only. Reduces visual noise in
 * dense form grids vs bordered inputs.
 * 
 * Hover: underline darkens + gray-2 bg tint
 * Focus: blue underline + blue-2 bg tint
 */
export function FieldInput(props: FieldInputProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <input
      class={`${styles.fieldBase} ${styles.fieldInput} ${local.class ?? ""}`}
      {...rest}
    />
  );
}

/* ── FieldSelect ───────────────────────────────────────────── */
interface FieldSelectProps extends JSX.SelectHTMLAttributes<HTMLSelectElement> {
  children: JSX.Element;
}

export function FieldSelect(props: FieldSelectProps) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <select
      class={`${styles.fieldBase} ${styles.fieldSelect} ${local.class ?? ""}`}
      {...rest}
    >
      {local.children}
    </select>
  );
}

/* ── FieldTextarea ─────────────────────────────────────────── */
interface FieldTextareaProps extends JSX.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function FieldTextarea(props: FieldTextareaProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <textarea
      class={`${styles.fieldBase} ${styles.fieldTextarea} ${local.class ?? ""}`}
      {...rest}
    />
  );
}

/* ── CellInput ─────────────────────────────────────────────── */

/**
 * CellInput
 * Minimal inline input for DataTable cells.
 * Lighter than FieldInput — no background on hover, border only.
 * 24px height (--h-xs), 12px font (--fs-sm).
 */
interface CellInputProps extends JSX.InputHTMLAttributes<HTMLInputElement> {}

export function CellInput(props: CellInputProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <input
      class={`${styles.cellInput} ${local.class ?? ""}`}
      {...rest}
    />
  );
}

interface CellSelectProps extends JSX.SelectHTMLAttributes<HTMLSelectElement> {
  children: JSX.Element;
}

export function CellSelect(props: CellSelectProps) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <select
      class={`${styles.cellInput} ${styles.cellSelect} ${local.class ?? ""}`}
      {...rest}
    >
      {local.children}
    </select>
  );
}
