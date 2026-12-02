import type { Enquiry } from "./enquiry";

// Delivers an enquiry to the shared Microsoft 365 mailbox through Microsoft Graph.
// The mailbox and the person who answers it are decision T017, which is not made yet.
// The settings below are secrets and account access. The team supplies them in the Vercel
// project settings, and they are never written in the repository or in a prompt.
//
//   ENQUIRY_TENANT_ID      the Microsoft 365 tenant
//   ENQUIRY_CLIENT_ID      an app registration with the Mail.Send application permission
//   ENQUIRY_CLIENT_SECRET  that app's secret
//   ENQUIRY_MAILBOX        the shared mailbox that sends the message
//   ENQUIRY_TO             the address that receives enquiries (the same mailbox, or the owner's)
//
// Until all five are set, delivery fails visibly. An enquiry is never accepted and then lost.

export class DeliveryNotConfigured extends Error {}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function deliverEnquiry(e: Enquiry): Promise<void> {
  const tenant = process.env.ENQUIRY_TENANT_ID;
  const clientId = process.env.ENQUIRY_CLIENT_ID;
  const secret = process.env.ENQUIRY_CLIENT_SECRET;
  const mailbox = process.env.ENQUIRY_MAILBOX;
  const to = process.env.ENQUIRY_TO;
  if (!tenant || !clientId || !secret || !mailbox || !to) throw new DeliveryNotConfigured();

  const tokenRes = await fetch(`https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: secret,
      scope: "https://graph.microsoft.com/.default",
      grant_type: "client_credentials",
    }),
  });
  if (!tokenRes.ok) throw new Error(`Token request failed with status ${tokenRes.status}`);
  const { access_token } = (await tokenRes.json()) as { access_token: string };

  const rows: [string, string][] = [
    ["Name", e.name],
    ["Company", e.company],
    ["Email", e.email],
    ["Phone", e.phone || "Not given"],
    ["Topic", e.topic],
    ["Consent to the privacy notice", "Given"],
  ];
  const html =
    "<table>" +
    rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("") +
    `</table><p>${escapeHtml(e.message).replace(/\n/g, "<br>")}</p>`;

  const sendRes = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(mailbox)}/sendMail`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: {
          subject: `Website enquiry: ${e.topic}`,
          body: { contentType: "HTML", content: html },
          toRecipients: [{ emailAddress: { address: to } }],
          replyTo: [{ emailAddress: { address: e.email } }],
        },
        saveToSentItems: true,
      }),
    },
  );
  if (!sendRes.ok) throw new Error(`Send request failed with status ${sendRes.status}`);
}
