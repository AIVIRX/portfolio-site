const features = [
  ["App Store Connect workspace", "Connect with a Team API key, load a catalog of apps and versions, and open a focused editor for each listing."],
  ["Field-by-field localization", "Translate app names, subtitles, promotional text, descriptions, keywords, URLs, and other listing fields across supported locales."],
  ["Single and batch translation", "Translate one locale at a time or translate a primary listing into every target locale with visible progress."],
  ["Direct publishing", "Review localized copy and update App Store Connect from the same workflow rather than moving text through spreadsheets."],
  ["Character-limit awareness", "Track each field’s limits, prevent invalid updates, and keep long translations within the constraints of the App Store."],
  ["Safe editing", "Surface unsaved-change confirmations when switching apps, versions, or fields, so active work is never discarded silently."],
  ["Version management", "Load existing versions and support creating or renaming an App Store version before preparing its metadata."],
  ["Resilient feedback", "Show scoped loading states, progress, readable errors, and retry behavior for network or App Store Connect failures."],
  ["Demo-friendly workflow", "Keep translation available in demo mode while clearly marking App Store Connect updates as read-only."],
  ["Pro access", "Use RevenueCat for entitlement checks, purchase restoration, and a native paywall experience."],
];

const architecture = [
  ["Models", "Typed models represent apps, versions, metadata fields, localized entries, sync status, and draft scope."],
  ["Workspace", "A SwiftUI workspace coordinates app selection, versions, field tabs, navigation, and unsaved-edit protection."],
  ["Services", "Dedicated clients handle App Store Connect requests, translation, anonymous authentication, credentials, and subscriptions."],
  ["State management", "Observable application state and focused view state keep loading, translation progress, validation, and publishing feedback predictable."],
  ["Security", "The App Store Connect private key stays in the device Keychain; anonymous Supabase sessions authorize translation requests without requiring a user account."],
];

const stack = [
  ["Language", "Swift"],
  ["UI framework", "SwiftUI"],
  ["Concurrency", "Swift concurrency, URLSession, and cancellation-aware async workflows"],
  ["App Store integration", "App Store Connect API with JWT authentication"],
  ["Translation backend", "Supabase Edge Functions with anonymous Supabase Auth"],
  ["Credential storage", "Keychain and Data Protection storage"],
  ["Subscriptions", "RevenueCat and RevenueCatUI"],
  ["Platforms", "iOS and macOS"],
];

const decisions = [
  ["Server-side translation boundary", "The native app sends a concise field-and-locale payload to a Supabase Edge Function instead of embedding an AI provider credential in the client."],
  ["App Store-aware validation", "Character counts, URL validation, read-only version checks, and per-field update guards catch invalid changes before a publish request."],
  ["Progressive batch work", "Bulk translation reports progress per locale, while completion and error feedback remain scoped to the app and metadata field being edited."],
  ["Reliable App Store requests", "The client generates short-lived JWTs, handles pagination for large catalogs, and retries throttled or intermittent failures where appropriate."],
  ["Protected edits", "Draft state and discard confirmation make navigation deliberate, preventing accidental loss while moving between versions, apps, and fields."],
  ["Local credential ownership", "Sensitive App Store Connect credentials stay in the device Keychain and can be disconnected from Settings at any time."],
];

function Entries({ items }: { items: string[][] }) {
  return <ul className="dockui-list">
    {items.map(([title, description]) => <li key={title}><strong>{title}:</strong> {description}</li>)}
  </ul>;
}

export default function MetadataTranslatorCaseStudy() {
  return <>
    <section id="features"><h2>Features</h2><Entries items={features} /></section>
    <section id="architecture"><h2>Architecture</h2><p>Metadata Translator uses a feature-organized SwiftUI workspace with dedicated App Store Connect, translation, authentication, credential, and subscription layers.</p><Entries items={architecture} /></section>
    <section id="technical-stack"><h2>Technical Stack</h2><Entries items={stack} /></section>
    <section id="engineering"><h2>Key Engineering Decisions</h2><Entries items={decisions} /></section>
  </>;
}
