import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { verifyIdentity } from "@/lib/everify";
import { prisma } from "@/lib/prisma";

// Called after EGov sign-in to run eKYC before a user is allowed to
// submit reports. Sets User.verified = true on success.
export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const body = await request.json();
  const { idType, idNumber } = body;

  try {
    const result = await verifyIdentity({
      egovId: session.user.egovId,
      name: session.user.name,
      idType,
      idNumber,
    });

    if (result.verified) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { verified: true },
      });
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("eVerify error:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 502 });
  }
}
