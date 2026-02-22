import { For } from "solid-js";
import styles from "./Breadcrumb.module.css";

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * Breadcrumb
 * Last item is always treated as current (no onClick needed).
 */
export function Breadcrumb(props: BreadcrumbProps) {
  return (
    <nav class={styles.breadcrumb} aria-label="Breadcrumb">
      <ol class={styles.list}>
        <For each={props.items}>
          {(item, index) => {
            const isLast = () => index() === props.items.length - 1;
            return (
              <>
                <li>
                  {isLast() ? (
                    <span class={styles.current} aria-current="page">
                      {item.label}
                    </span>
                  ) : (
                    <button class={styles.link} onClick={item.onClick}>
                      {item.label}
                    </button>
                  )}
                </li>
                {!isLast() && (
                  <li aria-hidden="true" class={styles.sep}>›</li>
                )}
              </>
            );
          }}
        </For>
      </ol>
    </nav>
  );
}
