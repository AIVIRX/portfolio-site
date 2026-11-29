const features = [
  ["Personalized onboarding", "Set a start date, motivation, and optional daily savings amount in a four-step flow that only commits data when the journey is complete."],
  ["Live sober-time counter", "Track time from seconds through days, surface the next milestone, and pair progress with an estimated savings total."],
  ["Daily check-ins", "Record a mood or write a reflection, with multiple entries per day and a calendar-based journal streak."],
  ["Separate progress systems", "Keep sober time and journal consistency distinct so a missed reflection never erases recovery progress."],
  ["Milestones and badges", "Celebrate sober-time and journal achievements with earned dates, progress details, and collectible native artwork."],
  ["Thoughtful restart flow", "Record a relapse with confirmation, preserve the completed period as a past chapter, and keep journal entries and earned badges intact."],
  ["Private insights", "Review current, longest, and total sober time, next milestones, and estimated savings without creating an account."],
  ["Lifetime Pro", "Unlock optional charts, personalized themes, journal search, and CSV export while keeping daily tracking, journaling, and achievements free."],
];

const architecture = [
  ["Models", "SwiftData entities `RecoveryJourney`, `CheckIn`, and `RelapseEvent` represent the current journey, reflections, and completed periods."],
  ["Views", "Feature-specific SwiftUI screens provide Today, Journey, Journal, Insights, and Settings experiences."],
  ["State management", "`@Query` reads persisted data while focused view models coordinate progress summaries, drafts, edits, and failure handling."],
  ["Design system", "Semantic recovery themes, reusable cards, and milestone components keep the interface consistent across light and dark appearances."],
  ["Services", "RevenueCat verifies Lifetime Pro access, while TelemetryDeck records only non-sensitive product analytics."],
];

const stack = [
  ["Language", "Swift"],
  ["UI framework", "SwiftUI"],
  ["Persistence", "SwiftData with local-only recovery data"],
  ["State management", "Observation, `@Query`, and focused view models"],
  ["Monetization", "RevenueCat and RevenueCatUI for Lifetime Pro"],
  ["Analytics", "TelemetryDeck for session, screen, onboarding, and paywall events"],
  ["Platform", "iOS"],
];

const decisions = [
  ["Local-first privacy", "Recovery details stay on-device. There is no account requirement, CloudKit is disabled, and personal reflections are not sent to purchase or analytics services."],
  ["Drafts save intentionally", "Onboarding and editors only persist changes on Save, so cancelling an edit never modifies the user’s recovery data."],
  ["Resilient progress calculation", "Sober time uses completed 24-hour periods, while journal streaks use local calendar days and remain correct across daylight-saving transitions."],
  ["A restart without erasure", "A relapse restarts the current counter but preserves prior chapters, journal history, and achievements so the product does not frame progress as all-or-nothing."],
  ["Accessible celebration", "System text styles, VoiceOver labels, adaptive layouts, reduced-motion support, and haptic preferences make milestones feel supportive without being overwhelming."],
];

function Entries({ items }: { items: string[][] }) {
  return <ul className="dockui-list">
    {items.map(([title, description]) => <li key={title}><strong>{title}:</strong> {description}</li>)}
  </ul>;
}

export default function SoberTrackerCaseStudy() {
  return <>
    <section id="features"><h2>Features</h2><Entries items={features} /></section>
    <section id="architecture"><h2>Architecture</h2><p>Sober Tracker is a local-first SwiftUI app organized around clear recovery models, feature-level views, and small view models that keep persistence and presentation concerns separate.</p><Entries items={architecture} /></section>
    <section id="technical-stack"><h2>Technical Stack</h2><Entries items={stack} /></section>
    <section id="engineering"><h2>Key Engineering Decisions</h2><Entries items={decisions} /></section>
  </>;
}
