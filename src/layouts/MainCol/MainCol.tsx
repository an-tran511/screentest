import { JSX } from "solid-js";
import styles from "./MainCol.module.css";

interface MainColProps {
  children: JSX.Element;
  noContext?: boolean;
}

export function MainCol(props: MainColProps) {
  return (
    <div class={`${styles.mainCol} ${props.noContext ? styles.mainColNoContext : ""}`}>
      {props.children}
    </div>
  );
}
