import { JSX } from "solid-js";
import styles from "./AppShell.module.css";

interface AppShellProps {
  children: JSX.Element;
}

/**
 * AppShell
 * 
 * Root layout container. Owns the full viewport.
 * Direct children are expected to be:
 *   - NavRail (fixed, left)
 *   - NavDrawer (fixed overlay, left + rail offset)
 *   - NavDrawerBackdrop (fixed)
 *   - MainCol (flex-1, scrollable)
 *   - ContextPanel (fixed, right)
 */
export function AppShell(props: AppShellProps) {
  return (
    <div class={styles.appShell}>
      {props.children}
    </div>
  );
}
