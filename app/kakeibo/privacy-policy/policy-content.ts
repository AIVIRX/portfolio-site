import { policyHtml as basePolicyHtml } from "../../sober-tracker/privacy-policy/policy-content";

const walletSection = `<h2>Apple Wallet and FinanceKit</h2>
<p>Where available, you can choose which eligible Apple Wallet accounts to share with Kakkoi through Apple’s FinanceKit. With your permission, Kakkoi reads account names and identifiers, balances, and transaction details such as dates, amounts, currencies, merchants, descriptions, categories and payment status. Eligible accounts may include Apple Card, Apple Cash and Savings.</p>
<p>Kakkoi uses this information on your iPhone to display balances and recent transactions. If you choose “Include in Insights” for a card, Kakkoi also uses eligible posted purchases in spending charts, cash flow totals and merchant rankings for the current session.</p>
<p>FinanceKit data stays in memory on your iPhone. Kakkoi does not save a permanent copy, include it in account sync, or send it to Kakkoi servers, Plaid, Coach, AI providers, analytics or advertising services. We do not sell this data or use it for marketing, advertising or personalization beyond the financial views you request. The general retention periods and third-party sharing provisions in this policy do not apply to FinanceKit data.</p>
<p>You can remove a card from Insights at any time. This stops its inclusion in Insights and leaves your Wallet permission in place. To change or revoke access, use Settings on your iPhone. Removing access leaves your original records in Apple Wallet.</p>`;

// Static policy supplied by the app owner. No user-generated HTML.
export const policyHtml = basePolicyHtml
  .replaceAll("Sober Streak: Day Counter", "Kakkoi: Budget & Expenses")
  .replaceAll("hello@maicol.me", "maicolky@gmail.com")
  .replaceAll("2026-10-27", "2026-12-15")
  .replace("<h2>Cookies and tracking technologies</h2>", walletSection + "<h2>Cookies and tracking technologies</h2>");
