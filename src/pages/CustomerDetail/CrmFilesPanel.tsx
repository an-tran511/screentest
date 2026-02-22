import { Button } from "../../blocks/Button/Button";
import styles from "./CrmFilesPanel.module.css";

const SEED_FILES = [
  { icon: "📄", name: "Acme_Cylinder_Report_Oct2024.pdf", meta: "2.1 MB · Nov 1 · Jamie D." },
  { icon: "🎨", name: "BerryBurst_v2_Artwork.ai",          meta: "18.4 MB · Oct 28 · Design" },
  { icon: "📋", name: "Q3_Order_Summary.xlsx",             meta: "140 KB · Oct 5 · Jamie D." },
];

export function CrmFilesPanel() {
  return (
    <div class={styles.panel}>
      <div class={styles.list}>
        {SEED_FILES.map(f => (
          <div class={styles.item}>
            <span class={styles.icon}>{f.icon}</span>
            <div class={styles.info}>
              <div class={styles.name}>{f.name}</div>
              <div class={styles.meta}>{f.meta}</div>
            </div>
            <Button size="xs" variant="ghost">⬇</Button>
          </div>
        ))}
      </div>
      <div class={styles.dropZone}>
        <div class={styles.dropIcon}>⬡</div>
        <div class={styles.dropLabel}>Drop files or click to attach</div>
        <div class={styles.dropHint}>PDF, AI, XLSX, JPG · max 50 MB</div>
      </div>
    </div>
  );
}
