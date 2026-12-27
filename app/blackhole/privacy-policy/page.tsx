import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../sober-tracker/privacy-policy/privacy-policy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — Blackhole",
  description: "Privacy policy for Blackhole: Storage Cleaner by Maicol Cabreja.",
};

export default function BlackholePrivacyPolicy() {
  return (
    <main className={styles.page}>
      <nav className={`nav ${styles.navigation}`} aria-label="Main navigation">
        <Link className="brand wordmark" href="/">Maicol<span>Cabreja</span></Link>
        <Link className={styles.back} href="/">Back to home <span aria-hidden="true">↗</span></Link>
      </nav>
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Blackhole: Storage Cleaner</p>
          <h1>Privacy Policy</h1>
          <p className={styles.date}>Effective December 27, 2026</p>
        </header>
        <div className={styles.content}>

          <p>Blackhole: Storage Cleaner is a Mac app by Maicol Cabreja. You can scan and review files without creating an account. Blackhole processes your files on your Mac. It does not send file contents, names, paths, or scan results to Maicol Cabreja or RevenueCat.</p>

          <h2>Scanning and cleanup</h2>
          <p>Blackhole checks Downloads for installers and large files. With your permission, it can also check app caches and logs. It reads file information such as names, locations, sizes, modification dates, and file identifiers to find matches and check that a file has not changed before cleanup. You can preview files with macOS Quick Look.</p>
          <p>You can decline folder access, stop a scan, or leave files unselected. If you drag files into Blackhole, you can review them before continuing. Blackhole only moves files to the Trash after you confirm. It never empties the Trash.</p>

          <h2>What stays on your Mac</h2>
          <p>Blackhole holds scan results and selections in memory during the session. It saves your preferences, a random identifier to remember the first free cleanup session, and macOS bookmarks for folders you approve. Bookmarks let Blackhole reopen those folders without asking each time.</p>
          <p>These settings and bookmarks can remain on your Mac until you remove the app’s local data. You can review available file permissions in System Settings under Privacy &amp; Security.</p>

          <h2>Purchases and RevenueCat</h2>
          <p>Apple processes the optional one-time Full Version purchase. Blackhole does not receive your payment card details. We use RevenueCat to display the purchase screen, verify purchases, restore access, and understand how the offer performs.</p>
          <p>RevenueCat may process a randomly generated app user ID, purchase history and transaction identifiers, app and device information, and interactions with the purchase screen. It receives your IP address when the app connects and may use it to estimate your country. We do not sell your information or use it for targeted advertising.</p>
          <p>Removing local app data does not erase purchase records held by Apple or RevenueCat. These providers retain records under their own policies. Read <a href="https://www.apple.com/legal/privacy/en-ww/">Apple’s Privacy Policy</a> and <a href="https://www.revenuecat.com/privacy">RevenueCat’s Privacy Policy</a> for details.</p>

          <h2>Visiting this page</h2>
          <p>Maicol.me uses Cloudflare to serve this page and TelemetryDeck to measure website visits. These services may process web request and browser information when you visit. They do not receive your Blackhole scan results.</p>

          <h2>Privacy questions and requests</h2>
          <p>For questions or requests to access, correct, or delete information, email Maicol Cabreja at <a href="mailto:hello@maicol.me">hello@maicol.me</a>. If you contact us, we use your email address and the information you provide to respond. Please leave out private files and redact sensitive paths from screenshots.</p>
          <p>We will update this page and its effective date when our practices change.</p>
        </div>
      </article>
    </main>
  );
}
