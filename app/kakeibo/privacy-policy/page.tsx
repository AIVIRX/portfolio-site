import type { Metadata } from "next";
import Link from "next/link";
import { policyHtml } from "./policy-content";
import styles from "../../sober-tracker/privacy-policy/privacy-policy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — Kakkoi: Budget & Expenses",
  description: "Privacy policy for Kakkoi: Budget & Expenses by Maicol Cabreja.",
};

export default function KakeiboPrivacyPolicy() {
  return (
    <main className={styles.page}>
      <nav className={`nav ${styles.navigation}`} aria-label="Main navigation">
        <Link className="brand wordmark" href="/">Maicol<span>Cabreja</span></Link>
        <Link className={styles.back} href="/">Back to home <span aria-hidden="true">↗</span></Link>
      </nav>
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Kakkoi: Budget &amp; Expenses</p>
          <h1>Privacy Policy</h1>
          <p className={styles.date}>Effective December 15, 2026</p>
        </header>
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: policyHtml }} />
      </article>
    </main>
  );
}
