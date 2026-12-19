import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import {
  deleteCourseImageIfLocal,
  isReadOnlyFsError,
  readCourses,
  writeCourses,
} from "@/lib/courses-store";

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
    const existing = await readCourses();
    const target = existing.find((course) => course.id === courseId);
    if (!target) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const updated = existing.filter((course) => course.id !== courseId);
    await writeCourses(updated);
    await deleteCourseImageIfLocal(target.image);

    return NextResponse.json({ ok: true, courses: updated });
  } catch (err) {
    console.error("DELETE /api/courses/[id] failed:", err);
    if (isReadOnlyFsError(err)) {
      return NextResponse.json(
        {
          error:
            "This deployment uses a read-only filesystem (Vercel), so courses cannot be deleted at runtime. Connect a database/storage service to manage courses on Vercel.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: "Failed to delete course." }, { status: 500 });
  }
}
