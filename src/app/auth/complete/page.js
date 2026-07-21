"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

// EGov callback redirects here with profile fields in the query string;
// this page completes the NextAuth sign-in and sends the user home.
export default function AuthCompletePage() {
  const params = useSearchParams();

  useEffect(() => {
    signIn("egov", {
      egovId: params.get("egovId"),
      name: params.get("name"),
      email: params.get("email"),
      phone: params.get("phone"),
      callbackUrl: "/",
    });
  }, [params]);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p>Finishing sign-in…</p>
    </main>
  );
}
