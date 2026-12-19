import { NextResponse } from "next/server";
import { readCourseImage } from "@/lib/courses-store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: { filename: string } }
) {
  const filename = context.params.filename;
  const result = await readCourseImage(filename);

  if (!result) {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      "Content-Type": result.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
