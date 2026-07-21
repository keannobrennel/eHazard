import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendReportStatusNotification } from "@/app/api/notify/route";

// GET /api/reports/:id
export async function GET(_request, { params }) {
  const report = await prisma.report.findUnique({
    where: { id: params.id },
    include: { reporter: true, responder: true },
  });
  if (!report) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(report);
}

// PATCH /api/reports/:id — Responder updates status; triggers an eMessage notification
export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  if (session.user.role !== "RESPONDER" && session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { status, statusNote } = await request.json();

  const report = await prisma.report.update({
    where: { id: params.id },
    data: {
      status,
      statusNote,
      responderId: session.user.id,
    },
    include: { reporter: true },
  });

  const message = `Your report "${report.title}" status is now: ${status}.${
    statusNote ? ` Note: ${statusNote}` : ""
  }`;

  await sendReportStatusNotification({
    reportId: report.id,
    userId: report.reporterId,
    phone: report.reporter.phone,
    egovId: report.reporter.egovId,
    message,
  });

  return NextResponse.json(report);
}
