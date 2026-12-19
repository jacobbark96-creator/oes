/**
 * Sends a website lead to the shared Google Sheet that feeds the CRM.
 *
 * The sheet is written by a Google Apps Script web app, which appends a row in
 * the same column layout the Facebook integration uses. Those rows are then
 * picked up and pushed to the CRM exactly like the incoming Facebook leads.
 *
 * This runs alongside FormSubmit — the email notification is unaffected. If the
 * sheet write fails for any reason the user is never blocked, because the email
 * has already gone out.
 */

// Set in .env (and in the Cloudflare Pages environment) as
// PUBLIC_SHEET_WEBHOOK_URL / PUBLIC_SHEET_SHARED_SECRET. While either is empty,
// sendLeadToSheet() silently does nothing.
const SHEET_WEBHOOK_URL = import.meta.env.PUBLIC_SHEET_WEBHOOK_URL ?? '';

// Must match SHARED_SECRET in the Apps Script. Note this is only a mild
// deterrent against casual spam: anything sent from a browser is visible to
// anyone who reads the page source.
const SHEET_SHARED_SECRET = import.meta.env.PUBLIC_SHEET_SHARED_SECRET ?? '';

export type LeadPayload = {
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  postcode?: string;
  /** Shown in the sheet's `platform` column, so sources stay distinguishable. */
  source: string;
  // Answers beyond contact details. Each is written to its own column for
  // website leads and forwarded on to the CRM.
  propertyType?: string;
  propertyCategory?: string;
  heatingSource?: string;
  ownership?: string;
  hasMortgage?: string;
  contactTime?: string;
  message?: string;
};

export function sendLeadToSheet(payload: LeadPayload): void {
  if (!SHEET_WEBHOOK_URL || !SHEET_SHARED_SECRET) return;

  try {
    // mode: 'no-cors' keeps this a simple request, so the Apps Script web app
    // accepts it without a preflight. keepalive lets it finish even when the
    // native contact form navigates away mid-request.
    fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      body: JSON.stringify({ secret: SHEET_SHARED_SECRET, ...payload }),
      mode: 'no-cors',
      keepalive: true,
    }).catch(() => {
      // The lead has already reached us by email, so a sheet failure is not
      // something the visitor needs to be told about.
    });
  } catch {
    // Never let this break the submission.
  }
}
