import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/reports — list reports (Responders/Admins see all, citizens see their own)
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const where =
    session.user.role === "CITIZEN" ? { reporterId: session.user.id } : {};

  const reports = await prisma.report.findMany({
    where,
    include: { reporter: true, responder: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(reports);
}

// POST /api/reports — citizen submits a new report (must be eVerify-verified)
export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  if (!session.user.verified) {
    return NextResponse.json(
      { error: "Identity not yet verified via eVerify" },
      { status: 403 }
    );
  }

  const { title, description, photoUrl, address } = await request.json();
  if (!title || !description) {
    return NextResponse.json(
      { error: "title and description are required" },
      { status: 400 }
    );
  }

  const report = await prisma.report.create({
    data: {
      title,
      description,
      photoUrl,
      address,
      reporterId: session.user.id,
    },
  });

  return NextResponse.json(report, { status: 201 });
}
