import { NextRequest, NextResponse } from "next/server";
import { normalizeIndianPhone, validateIndianPhone } from "@/lib/enquiry";

const WEBHOOK_URL = "https://spcoe.foxaircomm.co.in/api/webhook-leads/lead";
const INTEGRATION_KEY = "622e1e12-a5e9-45ff-a1f4-5e09d9720ee5";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const fullName = String(body.fullName ?? "").trim();
    if (!fullName) {
      return NextResponse.json(
        { success: false, message: "Student full name is required." },
        { status: 400 }
      );
    }

    const phoneDigits = normalizeIndianPhone(
      String(body.phoneNumber ?? body.phone ?? "")
    );
    const phoneError = validateIndianPhone(phoneDigits);
    if (phoneError) {
      return NextResponse.json(
        { success: false, message: phoneError },
        { status: 400 }
      );
    }

    const spaceIdx = fullName.indexOf(" ");
    const firstName = spaceIdx === -1 ? fullName : fullName.slice(0, spaceIdx);
    const lastName =
      spaceIdx === -1 ? "" : fullName.slice(spaceIdx + 1).trim();

    const selectedProgram = String(body.program ?? "").trim();

    const payload = {
      integrationKey: INTEGRATION_KEY,
      firstName,
      lastName,
      fullName,
      email: String(body.email ?? "").trim(),
      phoneNumber: phoneDigits,
      program: selectedProgram,
      course: selectedProgram,
      city: String(body.city ?? "").trim(),
      subSource: "website_form",
    };

    const webhookResponse = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const rawText = await webhookResponse.text();
    let parsed: Record<string, unknown> | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    const success =
      webhookResponse.status >= 200 && webhookResponse.status < 300;

    const output: Record<string, unknown> = {
      success,
      httpCode: webhookResponse.status,
    };

    if (parsed && typeof parsed === "object") {
      Object.assign(output, parsed);
    } else {
      output.message =
        rawText.trim() !== ""
          ? rawText
          : success
          ? "Lead submitted successfully."
          : "An error occurred during submission.";
    }

    return NextResponse.json(output, {
      status: success ? 200 : webhookResponse.status || 500,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? `Webhook Error: ${error.message}`
            : "Failed to forward enquiry.",
      },
      { status: 500 }
    );
  }
}
