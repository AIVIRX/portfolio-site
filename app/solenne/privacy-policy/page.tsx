import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../sober-tracker/privacy-policy/privacy-policy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy & Support — Solenne",
  description: "How Solenne handles your vision, stories, narration and subscription, and how to get help or delete your data.",
};

export default function SolennePrivacyPolicy() {
  return (
    <main className={styles.page}>
      <nav className={`nav ${styles.navigation}`} aria-label="Main navigation">
        <Link className="brand wordmark" href="/">Maicol<span>Cabreja</span></Link>
        <a className={styles.back} href="#support">Get support</a>
      </nav>
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Solenne for iPhone</p>
          <h1>Privacy Policy</h1>
          <p className={styles.date}>Effective January 1, 2027</p>
        </header>
        <div className={styles.content}>
          <p>Solenne is a personal storytelling and affirmation app by Maicol Cabreja. You choose whether to use AI writing, artwork and narration. You can keep using the on-device features of your subscription with those options turned off.</p>
          <p><a href="#delete">Delete your data</a> · <a href="#support">Contact support</a></p>

          <h2>What stays on your iPhone</h2>
          <p>Solenne saves your profile, vision, reflections, selected photo, stories, artwork, favorites, practice history and preferences on your device. The app schedules reminders locally if you allow notifications. Device backups may include app data depending on your Apple settings.</p>
          <p>Solenne does not upload your journal entries or photo to create a story. If you copy something into a prompt or story, it becomes part of the text you choose to send. Avoid sensitive details about yourself and others.</p>

          <h2>When you use AI</h2>
          <p>Solenne sends requests through Supabase to check access and reach the provider you approve. Here is what each feature shares.</p>
          <ul>
            <li><strong>Daily stories and covers.</strong> With your permission, Solenne sends the day and your reviewed vision to OpenAI to write ten stories when you open the app each day. This includes your goal, focus, tone, setting and details you added about your life, home, relationships or challenges, which can include financial circumstances. For each cover, OpenAI receives the title and up to 600 characters from the beginning of the story.</li>
            <li><strong>Individual stories.</strong> When you choose AI writing, OpenAI receives the scene and details you approve, such as your intention, setting, tone, optional first name and selected vision details. If you request custom artwork for that story, OpenAI receives the title and full story text.</li>
            <li><strong>Narration.</strong> When enabled, ElevenLabs receives the text to speak, including the story and affirmation, and your choice of narrator. Solenne saves audio on the device for replay. The voice previews included in the app play locally.</li>
          </ul>
          <p>In Solenne Settings you can turn off daily AI stories and covers or ElevenLabs narration. This stops future requests for the feature. It cannot recall information already sent. You can also choose <strong>Forget my vision</strong> to clear your vision answers while keeping your name and saved stories.</p>

          <h2>Guest accounts and subscriptions</h2>
          <p>Cloud features create a guest account with a random identifier in Supabase. Solenne keeps its sign-in credentials in the device Keychain. Supabase uses this identifier to check membership and count daily requests so that repeated attempts do not generate duplicate charges. Solenne’s daily usage table stores counters and request status. It contains no stories, answers or images.</p>
          <p>Apple handles payments. Solenne does not receive your payment card details. RevenueCat helps display offers, check and restore subscriptions and measure how the purchase screen performs. It processes app user identifiers, including an identifier linked to your guest account, purchase and transaction history, app and device information and purchase screen interactions. It may infer your country from your IP address. Solenne does not send RevenueCat your stories or journal.</p>
          <p>We do not sell your personal information or track you across other companies’ apps and websites for advertising.</p>

          <h2>How long information is kept</h2>
          <p>Local entries stay on your device until you remove them or erase the practice. Unsaved daily stories are replaced as the feed refreshes. Cached audio can also be cleared. The guest account remains until deleted. Old daily counts are cleared as new requests are processed or when the account is deleted.</p>
          <p>Service providers may keep technical logs, including IP addresses, timestamps and request details, for operations, security and abuse prevention. By default, OpenAI may retain prompts and outputs in abuse monitoring logs for up to 30 days, or longer if legally required. ElevenLabs may retain narration text and generated audio. Apple and RevenueCat may retain purchase records for billing, restoration, fraud prevention and legal obligations.</p>
          <p>Read more about <a href="https://supabase.com/privacy">Supabase privacy</a>, <a href="https://developers.openai.com/api/docs/guides/your-data">OpenAI API data controls</a>, <a href="https://elevenlabs.io/privacy-policy">ElevenLabs privacy</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat privacy</a> and <a href="https://www.apple.com/legal/privacy/en-ww/">Apple privacy</a>.</p>

          <h2 id="delete">Delete your data</h2>
          <p><strong>Cloud account.</strong> On the device you used, open Privacy from Solenne Settings, the welcome screen or the subscription screen. Choose <strong>Delete cloud account</strong> and confirm. This removes that Supabase guest account and its daily usage records. It leaves local entries and your subscription in place. Using cloud features again creates a new guest account.</p>
          <p><strong>Local entries.</strong> Choose <strong>Erase local practice</strong> in Solenne Settings to clear your local practice and cached narration separately. Removing the app alone can leave Keychain credentials, backups and cloud records in place.</p>
          <p>Neither action cancels billing or automatically erases records held separately by providers. <a href="https://apps.apple.com/account/subscriptions">Manage or cancel your Apple subscription</a>. For help with records held by our providers or if you no longer have the device, contact us below.</p>

          <h2 id="support">Solenne support</h2>
          <p>For technical help or to request access, correction or deletion, email Maicol Cabreja at <a href="mailto:hello@maicol.me?subject=Solenne%20support">hello@maicol.me</a>. Please include the app name and a short description. Leave out private entries, passwords and payment details. We may need to verify your request and may be unable to identify a guest account from an email address alone.</p>
          <p>We use your email address and message to respond and keep correspondence as needed to resolve your request or comply with legal obligations.</p>
          <h2>Visiting this page</h2>
          <p>Maicol.me uses Cloudflare to deliver this website and TelemetryDeck to measure visits. These services may process web request and browser information. They do not receive your Solenne practice from the app.</p>
          <p>We will update this page and the effective date when our practices change.</p>
        </div>
      </article>
    </main>
  );
}
