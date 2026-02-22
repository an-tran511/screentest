import { For, JSX } from "solid-js";
import styles from "./NavRail.module.css";

export interface NavRailModule {
  id: string;
  icon: string;
  label: string;
}

interface NavRailProps {
  modules: NavRailModule[];
  activeModule: string;
  onModuleClick: (id: string) => void;
  userInitials?: string;
  onSettingsClick?: () => void;
  onAvatarClick?: () => void;
}

/**
 * NavRail
 * 
 * Primary navigation rail. Always visible, 64px wide, dark background.
 * Renders one NavRailItem per module. Icon + label below for clear
 * module identity without requiring hover to understand context.
 * 
 * Fixed position, z-index: 50 (above NavDrawer overlay at z-45).
 */
export function NavRail(props: NavRailProps) {
  return (
    <nav class={styles.navRail} aria-label="Module navigation">
      {/* Logo */}
      <div class={styles.logo}>
        <div class={styles.logoMark}>N</div>
      </div>

      {/* Module items */}
      <div class={styles.items}>
        <For each={props.modules}>
          {(mod) => (
            <button
              class={`${styles.item} ${props.activeModule === mod.id ? styles.itemActive : ""}`}
              onClick={() => props.onModuleClick(mod.id)}
              title={mod.label}
              aria-current={props.activeModule === mod.id ? "page" : undefined}
            >
              <span class={styles.itemIcon} aria-hidden="true">{mod.icon}</span>
              <span class={styles.itemLabel}>{mod.label}</span>
            </button>
          )}
        </For>
      </div>

      {/* Footer */}
      <div class={styles.sep} aria-hidden="true" />
      <div class={styles.footer}>
        <button
          class={styles.item}
          onClick={props.onSettingsClick}
          title="Settings"
          style={{ padding: "7px 6px" }}
        >
          <span class={styles.itemIcon} style={{ "font-size": "15px" }} aria-hidden="true">⚙</span>
        </button>
        <button
          class={styles.avatar}
          onClick={props.onAvatarClick}
          title="Account"
          aria-label="Open account menu"
        >
          {props.userInitials ?? "?"}
        </button>
      </div>
    </nav>
  );
}
