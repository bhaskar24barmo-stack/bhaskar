import { NextResponse } from "next/server";

interface InquiryPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budgetScope?: string;
  timeline?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const service = body.service?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide your name and a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please include a brief description of your project (10+ characters)." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  const structuredBrief = {
    name,
    email,
    company: body.company?.trim() || "Not specified",
    service: service || "General Inquiry",
    budgetScope: body.budgetScope?.trim() || "Custom quote requested",
    timeline: body.timeline?.trim() || "Flexible",
    message,
    submittedAt: new Date().toISOString(),
  };

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(structuredBrief),
      });

      if (res.ok) {
        return NextResponse.json({
          ok: true,
          mode: "delivered",
          brief: structuredBrief,
        });
      }
    } catch {
      // Fall through to mailto handoff so user inquiry is never lost
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "mailto",
    brief: structuredBrief,
  });
}
