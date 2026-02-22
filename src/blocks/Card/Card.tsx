import { JSX, Show } from "solid-js";
import styles from "./Card.module.css";

interface CardProps {
  title?: string;
  subtitle?: string;
  headerRight?: JSX.Element;
  children: JSX.Element;
  noPadding?: boolean; // for cards that contain a table flush to edges
}

/**
 * Card
 * 
 * Standard content container with optional header.
 * Use noPadding for cards containing DataTable (table needs flush edges).
 */
export function Card(props: CardProps) {
  const hasHeader = () => props.title || props.headerRight;

  return (
    <div class={styles.card}>
      <Show when={hasHeader()}>
        <div class={styles.header}>
          <Show when={props.title}>
            <span class={styles.title}>{props.title}</span>
          </Show>
          <Show when={props.subtitle}>
            <span class={styles.subtitle}>{props.subtitle}</span>
          </Show>
          <Show when={props.headerRight}>
            <div class={styles.headerRight}>{props.headerRight}</div>
          </Show>
        </div>
      </Show>
      <div class={props.noPadding ? styles.bodyFlush : styles.body}>
        {props.children}
      </div>
    </div>
  );
}
