import { NextResponse } from "next/server";
import { isAdminAuthConfigured, isAdminRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const requiresUsername = Boolean(
    process.env.ADMIN_USERNAME && process.env.ADMIN_USERNAME.trim().length > 0
  );

  return NextResponse.json({
    isAdmin: isAdminRequest(),
    configured: isAdminAuthConfigured(),
    requiresUsername,
  });
}
