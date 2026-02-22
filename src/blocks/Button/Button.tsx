import { JSX, splitProps } from "solid-js";
import styles from "./Button.module.css";

type ButtonSize    = "xs" | "sm" | "md" | "lg" | "xl";
type ButtonVariant = "default" | "ghost" | "primary" | "success" | "danger";

interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  variant?: ButtonVariant;
  children: JSX.Element;
}

/**
 * Button
 * 
 * 5-variant height scale (uniform +4px steps):
 *   xs  22px  11px  icon-only cell actions
 *   sm  26px  12px  compact / toolbar / nav
 *   md  30px  13px  DEFAULT — all standard buttons
 *   lg  34px  14px  primary CTA (Confirm, Submit)
 *   xl  38px  15px  hero / touch (reserved)
 * 
 * Usage:
 *   <Button>Save Draft</Button>
 *   <Button size="lg" variant="primary">Confirm Order</Button>
 *   <Button size="xs" variant="danger">✕</Button>
 */
export function Button(props: ButtonProps) {
  const [local, rest] = splitProps(props, ["size", "variant", "children", "class"]);

  const size    = () => local.size    ?? "md";
  const variant = () => local.variant ?? "default";

  const classes = () => [
    styles.btn,
    styles[`btn--${size()}`],
    styles[`btn--${variant()}`],
    local.class ?? "",
  ].filter(Boolean).join(" ");

  return (
    <button class={classes()} {...rest}>
      {local.children}
    </button>
  );
}
