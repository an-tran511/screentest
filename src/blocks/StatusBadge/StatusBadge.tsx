import styles from "./StatusBadge.module.css";

type StatusVariant =
  | "draft"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

interface StatusBadgeProps {
  status: StatusVariant;
  label?: string; // override label, defaults to capitalized status
}

/**
 * StatusBadge
 * 
 * 18px pill with dot indicator. Always uses Geist Mono.
 * Color-coded per order status using Radix semantic colors.
 */
export function StatusBadge(props: StatusBadgeProps) {
  const label = () =>
    props.label ??
    props.status.charAt(0).toUpperCase() + props.status.slice(1);

  return (
    <span
      class={`${styles.badge} ${styles[`badge--${props.status}`]}`}
      aria-label={`Status: ${label()}`}
    >
      {label()}
    </span>
  );
}

/* ── Tag ──────────────────────────────────────────────────── */

type TagVariant = "blue" | "green" | "amber" | "red" | "violet" | "neutral";

interface TagProps {
  children: string;
  variant?: TagVariant;
}

/**
 * Tag
 * Compact uppercase label. 16px height. Used for categorical metadata
 * (e.g. "EXPRESS", "ALL IN STOCK").
 */
export function Tag(props: TagProps) {
  return (
    <span class={`${styles.tag} ${styles[`tag--${props.variant ?? "blue"}`]}`}>
      {props.children}
    </span>
  );
}
