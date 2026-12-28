import { Badge } from "../Avatar";
import styles from "./contact.module.css";

export default function SupportCard() {
  return (
    <div className={styles.ticket}>
      <div className={styles.serial} aria-hidden="true">Maicol Cabreja <i /></div>
      <div className={styles.panel}>
        <a className={styles.email} href="mailto:hello@maicol.me?subject=App%20Support">Email support</a>
        <p>hello@maicol.me</p>
      </div>
      <Badge />
    </div>
  );
}
