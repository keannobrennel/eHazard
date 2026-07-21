// EGov API client (stub — swap in real endpoints once EGovPH sandbox credentials arrive)
//
// Expected flow (typical OAuth2/OIDC-style government SSO):
// 1. Redirect user to EGov's authorize URL
// 2. EGov redirects back to /api/auth/egov/callback with a `code`
// 3. Exchange the code for tokens + user profile here

const EGOV_BASE_URL = process.env.EGOV_BASE_URL || "https://api.egov.ph.PLACEHOLDER";
const EGOV_CLIENT_ID = process.env.EGOV_CLIENT_ID || "PLACEHOLDER_CLIENT_ID";
const EGOV_CLIENT_SECRET = process.env.EGOV_CLIENT_SECRET || "PLACEHOLDER_CLIENT_SECRET";

export function getEgovAuthorizeUrl(redirectUri, state) {
  const params = new URLSearchParams({
    client_id: EGOV_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid profile",
    state,
  });
  return `${EGOV_BASE_URL}/oauth/authorize?${params.toString()}`;
}

export async function exchangeEgovCode(code, redirectUri) {
  // PLACEHOLDER — replace with the real token exchange once docs arrive
  const res = await fetch(`${EGOV_BASE_URL}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: EGOV_CLIENT_ID,
      client_secret: EGOV_CLIENT_SECRET,
    }),
  });

  if (!res.ok) {
    throw new Error(`EGov token exchange failed: ${res.status}`);
  }

  const tokenData = await res.json();
  // Expected shape (placeholder): { access_token, id_token, egov_id, name, email }
  return tokenData;
}

export async function fetchEgovProfile(accessToken) {
  // PLACEHOLDER — replace with the real profile endpoint once docs arrive
  const res = await fetch(`${EGOV_BASE_URL}/userinfo`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`EGov profile fetch failed: ${res.status}`);
  }
  return res.json();
}
