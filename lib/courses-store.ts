import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { INITIAL_COURSES, type Course } from "@/data/courses";

const DATA_DIR = path.join(process.cwd(), "data");
const COURSES_FILE = path.join(DATA_DIR, "courses-store.json");
const UPLOADS_DIR = path.join(DATA_DIR, "course-uploads");

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const SAFE_FILENAME_REGEX = /^[a-zA-Z0-9-]+\.(png|jpg|jpeg|webp|gif)$/;

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const EXTENSION_CONTENT_TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
};

export function normalizeCourseUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const withProtocol = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function normalizeImageUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Allow safe root-relative paths like /images/course.jpg or /api/course-images/...
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function isValidCourse(item: unknown): item is Course {
  if (!item || typeof item !== "object") return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.description === "string" &&
    typeof candidate.link === "string" &&
    (candidate.image === undefined || typeof candidate.image === "string") &&
    (candidate.createdAt === undefined || typeof candidate.createdAt === "string")
  );
}

export async function readCourses(): Promise<Course[]> {
  try {
    const content = await fs.readFile(COURSES_FILE, "utf8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed.filter(isValidCourse);
    }
  } catch (err) {
    const error = err as NodeJS.ErrnoException;
    if (error.code !== "ENOENT") {
      console.error("Failed to read courses store:", error);
    }
  }
  return [...INITIAL_COURSES];
}

export function isReadOnlyFsError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as NodeJS.ErrnoException).code;
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

export async function writeCourses(courses: Course[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${COURSES_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(courses, null, 2), "utf8");
  await fs.rename(tempFile, COURSES_FILE);
}

function matchesImageSignature(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 12) return false;

  if (ext === "png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  if (ext === "jpg" || ext === "jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (ext === "gif") {
    const header = buffer.subarray(0, 6).toString("ascii");
    return header === "GIF87a" || header === "GIF89a";
  }

  if (ext === "webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }

  return false;
}

export async function saveCourseImage(file: File): Promise<string> {
  const ext = ALLOWED_IMAGE_TYPES[file.type];
  if (!ext) {
    throw new Error("Unsupported image format. Please upload a PNG, JPG, WebP, or GIF image.");
  }

  if (file.size === 0) {
    throw new Error("The selected image file is empty.");
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error("Image file is too large. Maximum allowed size is 5 MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesImageSignature(buffer, ext)) {
    throw new Error("The uploaded file does not appear to be a valid image.");
  }

  const filename = `${crypto.randomUUID()}.${ext}`;
  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
  } catch (err) {
    if (isReadOnlyFsError(err)) {
      throw new Error(
        "File uploads cannot be saved on this read-only serverless deployment (Vercel). Connect external storage (e.g. Vercel Blob or Supabase) to upload pictures in production."
      );
    }
    throw err;
  }

  return `/api/course-images/${filename}`;
}

export async function readCourseImage(
  filename: string
): Promise<{ buffer: Buffer; contentType: string } | null> {
  if (!SAFE_FILENAME_REGEX.test(filename)) {
    return null;
  }

  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  const contentType = EXTENSION_CONTENT_TYPES[ext];
  if (!contentType) {
    return null;
  }

  try {
    const fullPath = path.join(UPLOADS_DIR, filename);
    const buffer = await fs.readFile(fullPath);
    return { buffer, contentType };
  } catch {
    return null;
  }
}

export async function deleteCourseImageIfLocal(imageUrl: string | undefined): Promise<void> {
  if (!imageUrl || !imageUrl.startsWith("/api/course-images/")) return;

  const filename = imageUrl.slice("/api/course-images/".length);
  if (!SAFE_FILENAME_REGEX.test(filename)) return;

  try {
    await fs.unlink(path.join(UPLOADS_DIR, filename));
  } catch {
    // Ignore missing file errors
  }
}
