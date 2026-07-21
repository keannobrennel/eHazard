import { NextResponse } from "next/server";
import { exchangeEgovCode, fetchEgovProfile } from "@/lib/egov";

// EGov redirects here after the citizen approves sign-in.
// We exchange the code, pull the profile, then hand off to NextAuth's
// credentials provider (id: "egov") to create the session.
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(`${origin}/?error=missing_code`);
  }

  try {
    const redirectUri = `${origin}/api/auth/egov/callback`;
    const tokenData = await exchangeEgovCode(code, redirectUri);
    const profile = await fetchEgovProfile(tokenData.access_token);

    // Hand off to the NextAuth credentials flow client-side by redirecting
    // with the profile fields as query params, which the sign-in page
    // uses to call signIn("egov", {...}).
    const params = new URLSearchParams({
      egovId: profile.egov_id || profile.sub,
      name: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
    });
    return NextResponse.redirect(`${origin}/auth/complete?${params.toString()}`);
  } catch (err) {
    console.error("EGov callback error:", err);
    return NextResponse.redirect(`${origin}/?error=egov_auth_failed`);
  }
}
