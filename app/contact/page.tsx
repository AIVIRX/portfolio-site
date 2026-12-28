import PortfolioFooter from "../PortfolioFooter";
import type { Metadata } from "next";
import Link from "next/link";
import SupportCard from "./SupportCard";
import "../portfolio.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & Support — Maicol Cabreja",
  description: "Get support for any of Maicol Cabreja’s apps, report a bug, share feedback, or ask a privacy question.",
};

export default function ContactPage() {
  return (
    <main id="home" className={`folio ${styles.support}`}>
      <div className="mast">
        <nav className="folio-nav wrap" aria-label="Main navigation">
          <Link className="signature" href="/">Maicol Cabreja</Link>
          <Link className="say" href="/">Back to home</Link>
        </nav>
        <div className={`wrap ${styles.hero}`}>
          <header>
            <h1><span>Support</span></h1>
            <p className={styles.intro}>Have a question, found a bug, or want to suggest a feature? Send me an email.</p>
          </header>
          <SupportCard />
        </div>
      </div>
      <div className={`wrap ${styles.notes}`}>
        <section>
          <h2>Reporting a bug</h2>
          <p>Tell me which app you’re using, your device model, and the app and operating system versions. What did you expect to happen, and what happened instead?</p>
          <p>Screenshots help. Please hide any personal details first.</p>
        </section>
        <section>
          <h2>Privacy questions</h2>
          <p>For privacy questions or data requests, email <a href="mailto:hello@maicol.me?subject=Privacy%20question">hello@maicol.me</a>.</p>
          <div className={styles.policies}>
            <a href="/gemwreck/privacy/">Gemwreck privacy policy</a>
            <Link href="/sober-tracker/privacy-policy/">Sober Streak privacy policy</Link>
          </div>
        </section>
      </div>
      <PortfolioFooter support />
    </main>
  );
}
