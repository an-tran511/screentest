import { createSignal, For, JSX, Show } from "solid-js";
import styles from "./ContextPanel.module.css";

export interface ContextPanelTab {
  id: string;
  label: string;
  content: JSX.Element;
}

interface ContextPanelProps {
  tabs: ContextPanelTab[];
  defaultTab?: string;
  hidden?: boolean;
}

/**
 * ContextPanel
 * 
 * Fixed right panel (288px). Always visible.
 * Shows contextual information for the current record:
 * activity timeline, comments, file attachments.
 * 
 * MainCol has margin-right: var(--w-context) so content
 * never slides under this panel.
 */
export function ContextPanel(props: ContextPanelProps) {
  const [activeTab, setActiveTab] = createSignal(
    props.defaultTab ?? props.tabs[0]?.id ?? ""
  );

  return (
    <aside class={`${styles.contextPanel} ${props.hidden ? styles.contextPanelHidden : ""}`} aria-label="Contextual information">
      {/* Tabs */}
      <div class={styles.tabs} role="tablist">
        <For each={props.tabs}>
          {(tab) => (
            <button
              class={`${styles.tab} ${activeTab() === tab.id ? styles.tabActive : ""}`}
              role="tab"
              aria-selected={activeTab() === tab.id}
              aria-controls={`ctx-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          )}
        </For>
      </div>

      {/* Panes */}
      <For each={props.tabs}>
        {(tab) => (
          <div
            id={`ctx-panel-${tab.id}`}
            class={`${styles.pane} ${activeTab() === tab.id ? styles.paneActive : ""}`}
            role="tabpanel"
            aria-hidden={activeTab() !== tab.id}
          >
            <Show when={activeTab() === tab.id}>
              {tab.content}
            </Show>
          </div>
        )}
      </For>
    </aside>
  );
}
