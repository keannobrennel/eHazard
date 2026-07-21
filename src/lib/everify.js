// eVerify API client (stub — swap in real endpoint once EGovPH sandbox credentials arrive)
//
// Purpose in eHazard: confirm the signed-in user's identity is verified
// before they're allowed to submit a report. This is what gives us
// reporter accountability instead of AI-based spam filtering.

const EVERIFY_BASE_URL = process.env.EVERIFY_BASE_URL || "https://api.everify.ph.PLACEHOLDER";
const EVERIFY_API_KEY = process.env.EVERIFY_API_KEY || "PLACEHOLDER_API_KEY";

export async function verifyIdentity({ egovId, name, idType, idNumber }) {
  // PLACEHOLDER — replace with real eKYC request/response shape once docs arrive
  const res = await fetch(`${EVERIFY_BASE_URL}/v1/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${EVERIFY_API_KEY}`,
    },
    body: JSON.stringify({ egovId, name, idType, idNumber }),
  });

  if (!res.ok) {
    throw new Error(`eVerify request failed: ${res.status}`);
  }

  const data = await res.json();
  // Expected shape (placeholder): { verified: boolean, verificationId: string }
  return data;
}
