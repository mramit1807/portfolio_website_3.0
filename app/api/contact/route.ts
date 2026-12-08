import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Node.js App Router endpoint handling portfolio contact inquiries.
 * Validates inputs and returns structured JSON feedback.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const topic = (body.topic ?? "Data / Business Analyst Role").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please include a brief message (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    // Structured server log for Node.js runtime / serverless deployments
    console.info("[portfolio-contact]", {
      receivedAt: new Date().toISOString(),
      name,
      email,
      topic,
      messageLength: message.length,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Message received! Thank you for reaching out—Amit will respond shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

