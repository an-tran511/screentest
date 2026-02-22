import { createSignal, For, JSX } from "solid-js";
import { Button } from "../Button/Button";
import styles from "./CommentThread.module.css";

/* ══════════════════════════════════════════
   TIMELINE
══════════════════════════════════════════ */

export interface TimelineEntry {
  icon?: string;
  iconVariant?: "default" | "blue" | "green" | "amber" | "violet";
  text: JSX.Element;
  time: string;
}

interface TimelineProps {
  entries: TimelineEntry[];
  emptyMessage?: string;
}

/**
 * Timeline
 * Vertical activity log. Each entry has icon, text, timestamp.
 * Connector lines drawn via ::after pseudo-element.
 */
export function Timeline(props: TimelineProps) {
  return (
    <div class={styles.timeline}>
      <For each={props.entries} fallback={
        <p class={styles.empty}>{props.emptyMessage ?? "No activity yet"}</p>
      }>
        {(entry) => (
          <div class={styles.timelineItem}>
            <div
              class={`${styles.dot} ${styles[`dot--${entry.iconVariant ?? "default"}`]}`}
              aria-hidden="true"
            >
              {entry.icon ?? "·"}
            </div>
            <div class={styles.itemBody}>
              <div class={styles.itemText}>{entry.text}</div>
              <div class={styles.itemTime}>{entry.time}</div>
            </div>
          </div>
        )}
      </For>
    </div>
  );
}

/* ══════════════════════════════════════════
   COMMENT THREAD
══════════════════════════════════════════ */

export interface Comment {
  id: string;
  authorInitials: string;
  authorName: string;
  authorColor?: string; // gradient string or color
  time: string;
  body: string;
}

interface CommentThreadProps {
  comments: Comment[];
  onSubmit: (text: string) => void;
}

/**
 * CommentThread
 * Scrollable comment list + composer at bottom.
 * onSubmit is called with the text content on send.
 */
export function CommentThread(props: CommentThreadProps) {
  const [value, setValue] = createSignal("");

  const handleSend = () => {
    const txt = value().trim();
    if (!txt) return;
    props.onSubmit(txt);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSend();
  };

  return (
    <>
      {/* Comment list */}
      <div class={styles.commentList}>
        <For each={props.comments}>
          {(comment) => (
            <div class={styles.comment}>
              <div
                class={styles.avatar}
                style={{ background: comment.authorColor ?? "linear-gradient(135deg, var(--blue-9), var(--violet-9))" }}
                aria-hidden="true"
              >
                {comment.authorInitials}
              </div>
              <div class={styles.commentContent}>
                <div class={styles.commentMeta}>
                  <span class={styles.commentName}>{comment.authorName}</span>
                  <span class={styles.commentTime}>{comment.time}</span>
                </div>
                <div class={styles.commentBody}>{comment.body}</div>
              </div>
            </div>
          )}
        </For>
      </div>

      {/* Composer */}
      <div class={styles.composer}>
        <textarea
          class={styles.composerInput}
          placeholder="Add a comment… (⌘↵ to send)"
          value={value()}
          onInput={(e) => setValue(e.currentTarget.value)}
          onKeyDown={handleKeyDown}
          aria-label="Comment text"
          rows={3}
        />
        <div class={styles.composerActions}>
          <span class={styles.composerHint}>@ Mention · # Tag</span>
          <div class={styles.composerButtons}>
            <Button size="xs" variant="ghost" aria-label="Attach file">📎</Button>
            <Button size="sm" variant="primary" onClick={handleSend}>Send</Button>
          </div>
        </div>
      </div>
    </>
  );
}
