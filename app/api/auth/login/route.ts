import { NextResponse } from "next/server";
import {
  createSessionToken,
  isAdminAuthConfigured,
  setAdminSessionCookie,
  verifyAdminPassword,
  verifyAdminUsername,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin login is not configured yet. Set ADMIN_PASSWORD in your .env.local file and restart the server.",
      },
      { status: 503 }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!password) {
    return NextResponse.json({ error: "Please enter the admin password." }, { status: 400 });
  }

  if (!verifyAdminUsername(username) || !verifyAdminPassword(password)) {
    return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json({ error: "Could not create session." }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true, isAdmin: true });
  setAdminSessionCookie(response, token, request);
  return response;
}
