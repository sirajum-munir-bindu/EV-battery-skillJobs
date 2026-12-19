import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteCourseById, isReadOnlyFsError } from "@/lib/courses-store";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  if (!isAdminRequest()) {
    return NextResponse.json(
      { error: "Unauthorized. Only admins can delete courses." },
      { status: 401 }
    );
  }

  const courseId = context.params.id;
  if (!courseId) {
    return NextResponse.json({ error: "Course ID is required." }, { status: 400 });
  }

  try {
    const result = await deleteCourseById(courseId);
    if (!result.deleted) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, courses: result.courses });
  } catch (err) {
    console.error("DELETE /api/courses/[id] failed:", err);
    if (isReadOnlyFsError(err)) {
      return NextResponse.json(
        {
          error:
            "Neon database connection is missing. Set DATABASE_URL in Vercel Environment Variables and redeploy so you can delete courses.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: "Failed to delete course." }, { status: 500 });
  }
}
