import { NextResponse } from "next/server";
import { sendStatusNotification } from "@/lib/emessage";
import { prisma } from "@/lib/prisma";

// Fired internally (see /api/reports/[id] PATCH) whenever a Responder
// updates a report's status. Sends the SMS + in-app notice and logs it.
export async function sendReportStatusNotification({ reportId, userId, phone, egovId, message }) {
  const notification = await prisma.notification.create({
    data: {
      userId,
      reportId,
      channel: "sms+in_app",
      message,
      status: "pending",
    },
  });

  try {
    const result = await sendStatusNotification({ phone, egovId, message });
    await prisma.notification.update({
      where: { id: notification.id },
      data: { status: result.status || "sent" },
    });
  } catch (err) {
    console.error("eMessage send failed:", err);
    await prisma.notification.update({
      where: { id: notification.id },
      data: { status: "failed" },
    });
  }
}

// Manual trigger endpoint (useful for testing the eMessage integration
// directly before it's wired into the status-update flow)
export async function POST(request) {
  const { userId, phone, egovId, message, reportId } = await request.json();

  if (!phone || !message) {
    return NextResponse.json({ error: "phone and message are required" }, { status: 400 });
  }

  await sendReportStatusNotification({ reportId, userId, phone, egovId, message });
  return NextResponse.json({ ok: true });
}
