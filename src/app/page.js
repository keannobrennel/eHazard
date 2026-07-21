import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getEgovAuthorizeUrl } from "@/lib/egov";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const redirectUri =
    (process.env.NEXTAUTH_URL || "http://localhost:3000") +
    "/api/auth/egov/callback";
  const egovAuthorizeUrl = getEgovAuthorizeUrl(redirectUri, "ehazard");

  return (
    <main className="mx-auto flex max-w-xl flex-col items-center gap-6 px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-blue-700">eHazard</h1>
      <p className="text-slate-600">Flag Hazards. Drive Action.</p>

      {session ? (
        <div className="flex flex-col items-center gap-3">
          <p>Signed in as {session.user.name || session.user.egovId}</p>
          <a
            href="/report"
            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white"
          >
            Submit a Report
          </a>
          <a href="/dashboard" className="text-sm text-blue-600 underline">
            Responder / Admin Dashboard
          </a>
        </div>
      ) : (
        <a
          href={egovAuthorizeUrl}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white"
        >
          Sign in with EGov
        </a>
      )}
    </main>
  );
}
