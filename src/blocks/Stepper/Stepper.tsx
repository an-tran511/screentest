import { For } from "solid-js";
import styles from "./Stepper.module.css";

export interface StepperStep {
  label: string;
  status: "done" | "active" | "pending";
}

interface StepperProps {
  steps: StepperStep[];
}

/**
 * Stepper
 * Horizontal progress indicator for multi-stage workflows.
 * Used in RecordHero of order detail view.
 */
export function Stepper(props: StepperProps) {
  return (
    <div class={styles.stepper} role="list" aria-label="Order progress">
      <For each={props.steps}>
        {(step, index) => (
          <div
            class={`${styles.step} ${styles[`step--${step.status}`]}`}
            role="listitem"
            aria-label={`${step.label}: ${step.status}`}
          >
            <div class={styles.node} aria-hidden="true">
              {step.status === "done"
                ? "✓"
                : String(index() + 1)}
            </div>
            <div class={styles.label}>{step.label}</div>
          </div>
        )}
      </For>
    </div>
  );
}
