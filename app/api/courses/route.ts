import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import type { Course } from "@/data/courses";
import {
  deleteCourseImageIfLocal,
  isReadOnlyFsError,
  normalizeCourseUrl,
  normalizeImageUrl,
  readCourses,
  saveCourseImage,
  writeCourses,
} from "@/lib/courses-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const courses = await readCourses();
    return NextResponse.json({ courses });
  } catch (err) {
    console.error("GET /api/courses failed:", err);
    return NextResponse.json({ error: "Failed to load courses." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!isAdminRequest()) {
    return NextResponse.json(
      { error: "Unauthorized. Only admins can add courses." },
      { status: 401 }
    );
  }

  let name = "";
  let description = "";
  let rawLink = "";
  let rawImageUrl = "";
  let imageFile: File | null = null;

  const contentType = request.headers.get("content-type") ?? "";

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const nameField = formData.get("name");
      const descField = formData.get("description");
      const linkField = formData.get("link");
      const imageUrlField = formData.get("imageUrl");
      const fileField = formData.get("imageFile");

      name = typeof nameField === "string" ? nameField.trim() : "";
      description = typeof descField === "string" ? descField.trim() : "";
      rawLink = typeof linkField === "string" ? linkField : "";
      rawImageUrl = typeof imageUrlField === "string" ? imageUrlField.trim() : "";

      if (fileField instanceof File && fileField.size > 0) {
        imageFile = fileField;
      }
    } else {
      const body = (await request.json()) as Record<string, unknown>;
      name = typeof body.name === "string" ? body.name.trim() : "";
      description = typeof body.description === "string" ? body.description.trim() : "";
      rawLink = typeof body.link === "string" ? body.link : "";
      rawImageUrl = typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";
    }
  } catch {
    return NextResponse.json({ error: "Invalid course payload." }, { status: 400 });
  }

  if (!name) {
    return NextResponse.json({ error: "Please enter a course name." }, { status: 400 });
  }
  if (!description) {
    return NextResponse.json({ error: "Please enter a course description." }, { status: 400 });
  }

  const normalizedLink = normalizeCourseUrl(rawLink);
  if (!normalizedLink) {
    return NextResponse.json(
      { error: "Please enter a valid course link (e.g. https://example.com/course)." },
      { status: 400 }
    );
  }

  let savedImagePath: string | undefined;
  let uploadedImagePath: string | undefined;

  try {
    if (imageFile) {
      uploadedImagePath = await saveCourseImage(imageFile);
      savedImagePath = uploadedImagePath;
    } else if (rawImageUrl) {
      const normalizedImg = normalizeImageUrl(rawImageUrl);
      if (!normalizedImg) {
        return NextResponse.json(
          { error: "Please enter a valid image URL starting with https://, http://, or /." },
          { status: 400 }
        );
      }
      savedImagePath = normalizedImg;
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save course image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const newCourse: Course = {
    id: crypto.randomUUID(),
    name,
    description,
    link: normalizedLink,
    ...(savedImagePath ? { image: savedImagePath } : {}),
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = await readCourses();
    const updated = [newCourse, ...existing];
    await writeCourses(updated);
    return NextResponse.json({ course: newCourse, courses: updated }, { status: 201 });
  } catch (err) {
    if (uploadedImagePath) {
      await deleteCourseImageIfLocal(uploadedImagePath);
    }
    console.error("POST /api/courses failed:", err);
    if (isReadOnlyFsError(err)) {
      return NextResponse.json(
        {
          error:
            "This deployment uses a read-only filesystem (Vercel), so courses cannot be saved to local files at runtime. Connect a database/storage service (e.g. Vercel Postgres/KV or Supabase) to save changes on Vercel.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "Failed to save course on the server." },
      { status: 500 }
    );
  }
}
