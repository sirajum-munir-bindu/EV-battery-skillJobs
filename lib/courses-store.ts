import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { INITIAL_COURSES, type Course } from "@/data/courses";

const DATA_DIR = path.join(process.cwd(), "data");
const COURSES_FILE = path.join(DATA_DIR, "courses-store.json");
const UPLOADS_DIR = path.join(DATA_DIR, "course-uploads");

const IMAGE_ROUTE_PREFIX = "/api/course-images/";

// Keep uploads under Vercel's 4.5 MB serverless request body limit
export const MAX_IMAGE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB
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

let cachedDatabaseUrl: string | null = null;
let cachedSql: NeonQueryFunction<false, false> | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function getDatabaseUrl(): string | null {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL ||
    null
  );
}

export function isDatabaseEnabled(): boolean {
  return Boolean(getDatabaseUrl());
}

function getSqlClient(): NeonQueryFunction<false, false> {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!cachedSql || cachedDatabaseUrl !== databaseUrl) {
    cachedDatabaseUrl = databaseUrl;
    cachedSql = neon(databaseUrl);
    schemaReadyPromise = null;
  }

  return cachedSql;
}

async function ensureSchema(sql: NeonQueryFunction<false, false>): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS courses (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          link TEXT NOT NULL,
          image TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS course_images (
          filename TEXT PRIMARY KEY,
          content_type TEXT NOT NULL,
          data_base64 TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }

  await schemaReadyPromise;
}

export function isReadOnlyFsError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as NodeJS.ErrnoException).code;
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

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

function mapCourseRow(row: Record<string, unknown>): Course {
  const createdAt =
    row.created_at instanceof Date
      ? row.created_at.toISOString()
      : typeof row.created_at === "string"
        ? row.created_at
        : undefined;

  return {
    id: String(row.id),
    name: String(row.name),
    description: String(row.description),
    link: String(row.link),
    ...(typeof row.image === "string" && row.image.length > 0
      ? { image: row.image }
      : {}),
    ...(createdAt ? { createdAt } : {}),
  };
}

async function readLocalCourses(): Promise<Course[]> {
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

async function writeLocalCourses(courses: Course[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${COURSES_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(courses, null, 2), "utf8");
  await fs.rename(tempFile, COURSES_FILE);
}

export async function readCourses(): Promise<Course[]> {
  if (isDatabaseEnabled()) {
    const sql = getSqlClient();
    await ensureSchema(sql);
    const rows = await sql`
      SELECT id, name, description, link, image, created_at
      FROM courses
      ORDER BY created_at DESC
    `;
    return rows.map((row) => mapCourseRow(row as Record<string, unknown>));
  }

  return readLocalCourses();
}

export async function createCourse(course: Course): Promise<Course[]> {
  if (isDatabaseEnabled()) {
    const sql = getSqlClient();
    await ensureSchema(sql);
    const createdAt = course.createdAt ?? new Date().toISOString();
    await sql`
      INSERT INTO courses (id, name, description, link, image, created_at)
      VALUES (
        ${course.id},
        ${course.name},
        ${course.description},
        ${course.link},
        ${course.image ?? null},
        ${createdAt}
      )
    `;
    return readCourses();
  }

  const existing = await readLocalCourses();
  const updated = [course, ...existing];
  await writeLocalCourses(updated);
  return updated;
}

export async function deleteCourseById(
  id: string
): Promise<{ deleted: boolean; courses: Course[] }> {
  if (isDatabaseEnabled()) {
    const sql = getSqlClient();
    await ensureSchema(sql);
    const rows = await sql`
      DELETE FROM courses
      WHERE id = ${id}
      RETURNING id, image
    `;
    if (rows.length === 0) {
      return { deleted: false, courses: [] };
    }
    const deletedImage =
      typeof rows[0].image === "string" ? rows[0].image : undefined;
    await deleteCourseImageIfLocal(deletedImage);
    const courses = await readCourses();
    return { deleted: true, courses };
  }

  const existing = await readLocalCourses();
  const target = existing.find((course) => course.id === id);
  if (!target) {
    return { deleted: false, courses: [] };
  }

  const updated = existing.filter((course) => course.id !== id);
  await writeLocalCourses(updated);
  await deleteCourseImageIfLocal(target.image);
  return { deleted: true, courses: updated };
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
    throw new Error("Image file is too large. Maximum allowed size is 4 MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesImageSignature(buffer, ext)) {
    throw new Error("The uploaded file does not appear to be a valid image.");
  }

  const filename = `${crypto.randomUUID()}.${ext}`;

  if (isDatabaseEnabled()) {
    const sql = getSqlClient();
    await ensureSchema(sql);
    await sql`
      INSERT INTO course_images (filename, content_type, data_base64)
      VALUES (${filename}, ${file.type}, ${buffer.toString("base64")})
    `;
    return `${IMAGE_ROUTE_PREFIX}${filename}`;
  }

  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
  } catch (err) {
    if (isReadOnlyFsError(err)) {
      throw new Error(
        "Neon database connection is missing. Set DATABASE_URL in Vercel Environment Variables and redeploy."
      );
    }
    throw err;
  }

  return `${IMAGE_ROUTE_PREFIX}${filename}`;
}

export async function readCourseImage(
  filename: string
): Promise<{ buffer: Buffer; contentType: string } | null> {
  if (!SAFE_FILENAME_REGEX.test(filename)) {
    return null;
  }

  if (isDatabaseEnabled()) {
    try {
      const sql = getSqlClient();
      await ensureSchema(sql);
      const rows = await sql`
        SELECT content_type, data_base64
        FROM course_images
        WHERE filename = ${filename}
        LIMIT 1
      `;
      if (rows.length > 0) {
        const contentType = String(rows[0].content_type);
        const dataBase64 = String(rows[0].data_base64);
        return {
          buffer: Buffer.from(dataBase64, "base64"),
          contentType,
        };
      }
    } catch (err) {
      console.error("Failed to read course image from Neon:", err);
    }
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
  if (!imageUrl || !imageUrl.startsWith(IMAGE_ROUTE_PREFIX)) return;

  const filename = imageUrl.slice(IMAGE_ROUTE_PREFIX.length);
  if (!SAFE_FILENAME_REGEX.test(filename)) return;

  if (isDatabaseEnabled()) {
    try {
      const sql = getSqlClient();
      await ensureSchema(sql);
      await sql`DELETE FROM course_images WHERE filename = ${filename}`;
    } catch (err) {
      console.warn("Failed to delete course image from Neon:", err);
    }
    return;
  }

  try {
    await fs.unlink(path.join(UPLOADS_DIR, filename));
  } catch {
    // Ignore missing file errors
  }
}
