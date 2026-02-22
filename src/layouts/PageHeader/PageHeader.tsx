import { JSX } from "solid-js";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  left?: JSX.Element;   // breadcrumb / title area
  right?: JSX.Element;  // actions area
}

/**
 * PageHeader
 * 
 * Topbar fixed to top of each view. 44px height.
 * Accepts a left slot (breadcrumbs, title) and right slot (actions).
 */
export function PageHeader(props: PageHeaderProps) {
  return (
    <header class={styles.pageHeader}>
      <div class={styles.left}>{props.left}</div>
      <div class={styles.right}>{props.right}</div>
    </header>
  );
}
