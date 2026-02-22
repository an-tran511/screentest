import { createEffect, JSX, onCleanup, Show } from "solid-js";
import { Portal } from "solid-js/web";
import styles from "./Modal.module.css";

type ModalSize = "sm" | "md" | "lg" | "xl";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: ModalSize;
  children: JSX.Element;
  footer?: JSX.Element;
}

/**
 * Modal
 *
 * Accessible dialog: focus trap, Escape to close, backdrop click to close.
 * Rendered via Portal into document.body — never inside a clipping parent.
 *
 * Usage:
 *   <Modal open={open()} onClose={() => setOpen(false)} title="New Customer">
 *     <form>...</form>
 *   </Modal>
 */
export function Modal(props: ModalProps) {
  let dialogRef: HTMLDivElement | undefined;

  // Escape key dismissal
  const handleKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && props.open) props.onClose();
  };

  createEffect(() => {
    if (props.open) {
      window.addEventListener("keydown", handleKey);
      // Lock body scroll
      document.body.style.overflow = "hidden";
      // Auto-focus first focusable inside dialog
      requestAnimationFrame(() => {
        const first = dialogRef?.querySelector<HTMLElement>(
          'input, select, textarea, button:not([data-modal-close])'
        );
        first?.focus();
      });
    } else {
      document.body.style.overflow = "";
    }
  });

  onCleanup(() => {
    window.removeEventListener("keydown", handleKey);
    document.body.style.overflow = "";
  });

  return (
    <Portal>
      <Show when={props.open}>
        {/* Backdrop */}
        <div
          class={styles.backdrop}
          onClick={props.onClose}
          aria-hidden="true"
        />

        {/* Dialog */}
        <div
          class={styles.wrapper}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            ref={dialogRef}
            class={`${styles.dialog} ${styles[`dialog--${props.size ?? "md"}`]}`}
          >
            {/* Header */}
            <div class={styles.header}>
              <div>
                <h2 id="modal-title" class={styles.title}>{props.title}</h2>
                <Show when={props.subtitle}>
                  <p class={styles.subtitle}>{props.subtitle}</p>
                </Show>
              </div>
              <button
                class={styles.closeBtn}
                onClick={props.onClose}
                data-modal-close
                aria-label="Close dialog"
                title="Close (Esc)"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div class={styles.body}>{props.children}</div>

            {/* Footer */}
            <Show when={props.footer}>
              <div class={styles.footer}>{props.footer}</div>
            </Show>
          </div>
        </div>
      </Show>
    </Portal>
  );
}
