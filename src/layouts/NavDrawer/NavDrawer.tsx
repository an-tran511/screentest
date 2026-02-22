import { For, Show } from "solid-js";
import styles from "./NavDrawer.module.css";

export interface NavDrawerItem {
  icon: string;
  label: string;
  badge?: string;
  badgeVariant?: "danger" | "info" | "neutral";
  active?: boolean;
  onClick?: () => void;
}

export interface NavDrawerSection {
  label: string;
  items: NavDrawerItem[];
}

interface NavDrawerProps {
  open: boolean;
  moduleIcon: string;
  moduleName: string;
  moduleColor: string;
  sections: NavDrawerSection[];
  onClose: () => void;
}

/**
 * NavDrawer
 * 
 * Secondary navigation panel. Overlays main content — never shifts layout.
 * Slides in from behind the NavRail (translateX -100% -> 0).
 * z-index: 45 — above main content, below NavRail (z-50).
 * 
 * Dismissed by:
 *   - Close button
 *   - NavDrawerBackdrop click
 *   - Cmd/Ctrl+B keyboard shortcut (handled in parent)
 */
export function NavDrawer(props: NavDrawerProps) {
  return (
    <aside
      class={`${styles.navDrawer} ${props.open ? styles.open : ""}`}
      aria-label="Section navigation"
      aria-hidden={!props.open}
    >
      {/* Header */}
      <div class={styles.header}>
        <div
          class={styles.moduleIcon}
          style={{ background: props.moduleColor }}
          aria-hidden="true"
        >
          {props.moduleIcon}
        </div>
        <span class={styles.moduleName}>{props.moduleName}</span>
        <button
          class={styles.closeBtn}
          onClick={props.onClose}
          aria-label="Close navigation drawer (⌘B)"
          title="Close (⌘B)"
        >
          ✕
        </button>
      </div>

      {/* Scrollable nav content */}
      <nav class={styles.scroll}>
        <For each={props.sections}>
          {(section, sectionIndex) => (
            <>
              <Show when={sectionIndex() > 0}>
                <div class={styles.sectionSep} aria-hidden="true" />
              </Show>
              <div class={styles.section}>
                <span class={styles.sectionLabel}>{section.label}</span>
                <For each={section.items}>
                  {(item) => (
                    <button
                      class={`${styles.navItem} ${item.active ? styles.navItemActive : ""}`}
                      onClick={item.onClick}
                      aria-current={item.active ? "page" : undefined}
                    >
                      <span class={styles.navItemIcon} aria-hidden="true">{item.icon}</span>
                      <span class={styles.navItemLabel}>{item.label}</span>
                      <Show when={item.badge}>
                        <span
                          class={`${styles.badge} ${styles[`badge--${item.badgeVariant ?? "neutral"}`]}`}
                        >
                          {item.badge}
                        </span>
                      </Show>
                    </button>
                  )}
                </For>
              </div>
            </>
          )}
        </For>
      </nav>
    </aside>
  );
}

/**
 * NavDrawerBackdrop
 * 
 * Invisible click-catcher. Sits between main content (z-1) and
 * NavDrawer (z-45). Transparent — no dimming — so main content
 * remains visually accessible while drawer is open.
 */
interface NavDrawerBackdropProps {
  open: boolean;
  onClose: () => void;
}

export function NavDrawerBackdrop(props: NavDrawerBackdropProps) {
  return (
    <Show when={props.open}>
      <div
        class={styles.backdrop}
        onClick={props.onClose}
        aria-hidden="true"
      />
    </Show>
  );
}
