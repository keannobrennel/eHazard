// eMessage API client (stub — swap in real endpoint once EGovPH sandbox credentials arrive)
//
// Purpose in eHazard: whenever a Responder updates a report's status,
// this fires a unified SMS + in-app notification to the reporter.

const EMESSAGE_BASE_URL = process.env.EMESSAGE_BASE_URL || "https://api.emessage.ph.PLACEHOLDER";
const EMESSAGE_API_KEY = process.env.EMESSAGE_API_KEY || "PLACEHOLDER_API_KEY";

export async function sendStatusNotification({ phone, egovId, message }) {
  // PLACEHOLDER — replace with real request/response shape once docs arrive
  const res = await fetch(`${EMESSAGE_BASE_URL}/v1/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${EMESSAGE_API_KEY}`,
    },
    body: JSON.stringify({
      recipientPhone: phone,
      recipientEgovId: egovId,
      channel: "sms+in_app",
      message,
    }),
  });

  if (!res.ok) {
    throw new Error(`eMessage send failed: ${res.status}`);
  }

  const data = await res.json();
  // Expected shape (placeholder): { status: "sent" | "failed", messageId: string }
  return data;
}
