import { policyHtml as basePolicyHtml } from "../../sober-tracker/privacy-policy/policy-content";

// Static policy supplied by the app owner. No user-generated HTML.
export const policyHtml = basePolicyHtml
  .replaceAll("Sober Streak: Day Counter", "Kakkoi: Budget & Expenses")
  .replaceAll("hello@maicol.me", "maicolky@gmail.com")
  .replaceAll("2026-10-27", "2026-12-01");
