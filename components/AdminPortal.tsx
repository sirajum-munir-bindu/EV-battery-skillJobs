"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Course } from "@/data/courses";
import {
  Lock,
  LogOut,
  ShieldCheck,
  Plus,
  Trash2,
  ExternalLink,
  ArrowLeft,
  BookOpen,
  Link as LinkIcon,
  Image as ImageIcon,
  Upload,
  Loader2,
  GraduationCap,
  X,
} from "lucide-react";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
]);

function normalizeCourseUrl(raw: string): string | null {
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

function getSafeImageSrc(url: string | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

type ImageMode = "upload" | "url";

interface AdminPortalProps {
  initialIsAdmin: boolean;
  initialConfigured: boolean;
  initialRequiresUsername: boolean;
  initialCourses: Course[];
}

export default function AdminPortal({
  initialIsAdmin,
  initialConfigured,
  initialRequiresUsername,
  initialCourses,
}: AdminPortalProps) {
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const [authConfigured] = useState(initialConfigured);
  const [requiresUsername] = useState(initialRequiresUsername);

  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Login state
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Add course form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [imageMode, setImageMode] = useState<ImageMode>("upload");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadCourses = useCallback(async () => {
    setIsLoadingCourses(true);
    setActionError(null);
    try {
      const res = await fetch("/api/courses", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Could not load courses.");
      }
      const data = (await res.json()) as { courses?: Course[] };
      setCourses(Array.isArray(data.courses) ? data.courses : []);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Could not load courses."
      );
    } finally {
      setIsLoadingCourses(false);
    }
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setImagePreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreviewUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [imageFile]);

  const resetForm = () => {
    setName("");
    setDescription("");
    setLink("");
    setImageMode("upload");
    setImageFile(null);
    setImageUrl("");
    setFormError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageFile(null);
      return;
    }

    if (!ALLOWED_IMAGE_MIME.has(file.type)) {
      setFormError("Please select a PNG, JPG, WebP, or GIF image.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setFormError("Image file is too large. Maximum allowed size is 5 MB.");
      e.target.value = "";
      return;
    }

    setFormError(null);
    setImageFile(file);
  };

  const clearSelectedFile = () => {
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
        }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setLoginError(data.error ?? "Invalid admin credentials.");
        return;
      }

      setLoginPassword("");
      setLoginUsername("");
      setIsAdmin(true);
      await loadCourses();
    } catch {
      setLoginError("Could not reach the server. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsAdmin(false);
      setCourses([]);
      setFormSuccess(null);
      setActionError(null);
      resetForm();
    }
  };

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSuccess(null);
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const normalizedLink = normalizeCourseUrl(link);

    if (!trimmedName) {
      setFormError("Please enter a course name.");
      return;
    }
    if (!trimmedDescription) {
      setFormError("Please enter a course description.");
      return;
    }
    if (!normalizedLink) {
      setFormError("Please enter a valid course link (e.g. https://example.com/course).");
      return;
    }
    if (imageMode === "url" && imageUrl.trim() && !getSafeImageSrc(imageUrl)) {
      setFormError("Please enter a valid image URL starting with https://, http://, or /.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", trimmedName);
      formData.append("description", trimmedDescription);
      formData.append("link", normalizedLink);

      if (imageMode === "upload" && imageFile) {
        formData.append("imageFile", imageFile);
      } else if (imageMode === "url" && imageUrl.trim()) {
        formData.append("imageUrl", imageUrl.trim());
      }

      const res = await fetch("/api/courses", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        error?: string;
        courses?: Course[];
        course?: Course;
      };

      if (res.status === 401) {
        setIsAdmin(false);
        setLoginError("Your admin session expired. Please sign in again.");
        return;
      }

      if (!res.ok) {
        setFormError(data.error ?? "Failed to add course.");
        return;
      }

      if (Array.isArray(data.courses)) {
        setCourses(data.courses);
      } else if (data.course) {
        setCourses((prev) => [data.course as Course, ...prev]);
      }

      resetForm();
      setFormSuccess("Course published! Viewers can now see it on the homepage.");
    } catch {
      setFormError("Could not save the course. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCourse = async (course: Course) => {
    const confirmed = window.confirm(`Remove "${course.name}"?`);
    if (!confirmed) return;

    setDeletingId(course.id);
    setActionError(null);
    setFormSuccess(null);

    try {
      const res = await fetch(`/api/courses/${encodeURIComponent(course.id)}`, {
        method: "DELETE",
      });

      const data = (await res.json()) as { error?: string; courses?: Course[] };

      if (res.status === 401) {
        setIsAdmin(false);
        setLoginError("Your admin session expired. Please sign in again.");
        return;
      }

      if (!res.ok) {
        setActionError(data.error ?? "Failed to delete course.");
        return;
      }

      if (Array.isArray(data.courses)) {
        setCourses(data.courses);
      } else {
        setCourses((prev) => prev.filter((c) => c.id !== course.id));
      }
    } catch {
      setActionError("Could not delete the course. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const urlPreviewSrc = imageMode === "url" ? getSafeImageSrc(imageUrl) : null;
  const activePreview = imageMode === "upload" ? imagePreviewUrl : urlPreviewSrc;
  const coursesWithImages = courses.filter((c) => Boolean(c.image)).length;

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 bg-[#0D1117]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="relative w-10 h-8 rounded-lg overflow-hidden border border-white/15 bg-[#0D1117] p-0.5 flex items-center justify-center">
                <Image
                  src="/logo.jpg"
                  alt="SkillJobs Daffodil EV R&D Logo"
                  width={40}
                  height={32}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-xs font-bold tracking-wider text-white uppercase font-heading">
                  SkillJobs–Daffodil
                </span>
                <span className="text-[10px] tracking-widest text-ecoGreen uppercase font-mono">
                  Admin Portal
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/#courses"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slateDark border border-white/10 text-softGrey hover:text-white hover:border-ecoGreen/40 text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Site</span>
            </Link>

            {isAdmin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slateDark border border-white/10 text-softGrey hover:text-red-400 hover:border-red-400/40 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {!isAdmin ? (
          <div className="max-w-md mx-auto mt-6 sm:mt-12">
            <div className="glass-panel rounded-2xl border border-white/15 bg-[#0F1722]/90 shadow-2xl overflow-hidden">
              <div className="bg-[#141E2C] px-6 py-5 border-b border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-ecoGreen/10 border border-ecoGreen/30 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-ecoGreen" />
                </div>
                <div>
                  <h1 className="text-lg font-extrabold uppercase tracking-tight text-white font-heading">
                    Admin Login
                  </h1>
                  <p className="text-[11px] font-mono text-softGrey/80">
                    Sign in to manage courses
                  </p>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
                {!authConfigured && (
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                    Admin login is not configured yet. Set{" "}
                    <code className="font-mono text-amber-100">ADMIN_PASSWORD</code>{" "}
                    in <code className="font-mono text-amber-100">.env.local</code> and restart the server.
                  </div>
                )}

                {loginError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                    {loginError}
                  </div>
                )}

                {requiresUsername && (
                  <div>
                    <label
                      htmlFor="admin-username"
                      className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5"
                    >
                      Admin Username
                    </label>
                    <input
                      id="admin-username"
                      type="text"
                      required
                      autoComplete="username"
                      autoFocus
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="Enter admin username"
                      className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-sm text-white placeholder:text-softGrey/50 focus:outline-none focus:border-ecoGreen transition-colors"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5"
                  >
                    Admin Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    autoFocus={!requiresUsername}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-sm text-white placeholder:text-softGrey/50 focus:outline-none focus:border-ecoGreen transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn || !authConfigured}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-60 transition-all shadow-lg shadow-ecoGreen/20 cursor-pointer"
                >
                  {isLoggingIn && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Sign In to Admin Panel</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Heading & Stats */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-ecoGreen/10 border border-ecoGreen/30 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Session Active</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
                  Course Management
                </h1>
                <p className="text-sm text-softGrey mt-1.5 font-editorial">
                  Add or remove courses shown to viewers in the Courses section on the website.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 shrink-0">
                <div className="px-4 py-3 rounded-xl bg-slateDark/70 border border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-softGrey">
                    Published
                  </div>
                  <div className="text-xl font-extrabold text-white font-heading">
                    {courses.length}
                  </div>
                </div>
                <div className="px-4 py-3 rounded-xl bg-slateDark/70 border border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-softGrey">
                    With Picture
                  </div>
                  <div className="text-xl font-extrabold text-ecoGreen font-heading">
                    {coursesWithImages}
                  </div>
                </div>
              </div>
            </div>

            {actionError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center justify-between gap-3">
                <span>{actionError}</span>
                <button
                  type="button"
                  onClick={() => setActionError(null)}
                  className="text-red-300 hover:text-white cursor-pointer"
                  aria-label="Dismiss message"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Add Course Form */}
              <section className="lg:col-span-5 glass-panel rounded-2xl border border-white/15 bg-[#0F1722]/90 overflow-hidden shadow-xl">
                <div className="bg-[#141E2C] px-6 py-4 border-b border-white/10 flex items-center gap-2.5">
                  <Plus className="w-4 h-4 text-ecoGreen" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white font-heading">
                    Add New Course
                  </h2>
                </div>

                <form onSubmit={handleAddCourse} className="p-6 space-y-4">
                  {formError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                      {formError}
                    </div>
                  )}

                  {formSuccess && (
                    <div className="p-3 rounded-xl bg-ecoGreen/10 border border-ecoGreen/30 text-xs text-ecoGreen">
                      {formSuccess}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="admin-course-name"
                      className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5"
                    >
                      Course Name
                    </label>
                    <input
                      id="admin-course-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. EV Battery Diagnostics & Safety"
                      className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-sm text-white placeholder:text-softGrey/50 focus:outline-none focus:border-ecoGreen transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-course-description"
                      className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5"
                    >
                      Course Description
                    </label>
                    <textarea
                      id="admin-course-description"
                      rows={3}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Write a brief overview of what learners will gain..."
                      className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-sm text-white placeholder:text-softGrey/50 focus:outline-none focus:border-ecoGreen transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-course-link"
                      className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5"
                    >
                      Course Link
                    </label>
                    <div className="relative">
                      <LinkIcon className="w-4 h-4 text-softGrey/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="admin-course-link"
                        type="text"
                        inputMode="url"
                        required
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="https://example.com/course-details"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-sm text-white placeholder:text-softGrey/50 focus:outline-none focus:border-ecoGreen transition-colors"
                      />
                    </div>
                  </div>

                  {/* Picture Upload or URL */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-softGrey">
                        Course Picture <span className="text-softGrey/60">(Optional)</span>
                      </span>
                      <div className="inline-flex rounded-lg bg-slateDark/80 border border-white/10 p-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setImageMode("upload");
                            setFormError(null);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                            imageMode === "upload"
                              ? "bg-ecoGreen/20 text-ecoGreen"
                              : "text-softGrey hover:text-white"
                          }`}
                        >
                          Upload
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setImageMode("url");
                            setFormError(null);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                            imageMode === "url"
                              ? "bg-ecoGreen/20 text-ecoGreen"
                              : "text-softGrey hover:text-white"
                          }`}
                        >
                          Image URL
                        </button>
                      </div>
                    </div>

                    {imageMode === "upload" ? (
                      <div>
                        <input
                          ref={fileInputRef}
                          id="admin-course-image-file"
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        <label
                          htmlFor="admin-course-image-file"
                          className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-white/20 bg-slateDark/40 hover:border-ecoGreen/50 hover:bg-slateDark/60 transition-colors cursor-pointer text-center"
                        >
                          <Upload className="w-5 h-5 text-ecoGreen" />
                          <span className="text-xs text-white font-medium break-all">
                            {imageFile ? imageFile.name : "Click to upload a course picture"}
                          </span>
                          <span className="text-[11px] text-softGrey/70">
                            PNG, JPG, WebP, or GIF (max 5 MB)
                          </span>
                        </label>
                        {imageFile && (
                          <button
                            type="button"
                            onClick={clearSelectedFile}
                            className="mt-2 text-[11px] font-mono text-softGrey hover:text-red-400 transition-colors cursor-pointer"
                          >
                            Remove selected picture
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="relative">
                        <ImageIcon className="w-4 h-4 text-softGrey/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="admin-course-image-url"
                          type="text"
                          inputMode="url"
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          placeholder="https://example.com/course-banner.jpg"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-sm text-white placeholder:text-softGrey/50 focus:outline-none focus:border-ecoGreen transition-colors"
                        />
                      </div>
                    )}

                    {activePreview && (
                      <div className="mt-3 relative h-36 rounded-xl overflow-hidden border border-white/10 bg-slateDark">
                        <img
                          src={activePreview}
                          alt="Course picture preview"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#0D1117]/80 border border-white/10 text-[10px] font-mono uppercase text-ecoGreen">
                          Preview
                        </span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-60 transition-all shadow-lg shadow-ecoGreen/20 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>Publish Course</span>
                  </button>
                </form>
              </section>

              {/* Right: Published Courses List */}
              <section className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-ecoGreen" />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white font-heading">
                      Published Courses ({courses.length})
                    </h2>
                  </div>
                </div>

                {isLoadingCourses ? (
                  <div className="glass-panel rounded-2xl border border-white/10 p-10 text-center flex items-center justify-center gap-2.5 text-sm text-softGrey">
                    <Loader2 className="w-4 h-4 text-ecoGreen animate-spin" />
                    <span>Loading courses...</span>
                  </div>
                ) : courses.length === 0 ? (
                  <div className="glass-panel rounded-2xl border border-dashed border-white/15 p-12 text-center">
                    <div className="w-12 h-12 rounded-xl bg-ecoGreen/10 border border-ecoGreen/30 flex items-center justify-center mx-auto mb-4">
                      <GraduationCap className="w-6 h-6 text-ecoGreen" />
                    </div>
                    <h3 className="text-base font-bold text-white uppercase font-heading mb-1.5">
                      No Courses Yet
                    </h3>
                    <p className="text-xs sm:text-sm text-softGrey max-w-sm mx-auto">
                      Use the form on the left to publish your first course.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {courses.map((course) => {
                      const safeImg = getSafeImageSrc(course.image);
                      const showImage = Boolean(safeImg) && !failedImages[course.id];
                      const safeLink = normalizeCourseUrl(course.link) ?? "#";

                      return (
                        <article
                          key={course.id}
                          className="glass-panel rounded-2xl border border-white/10 hover:border-ecoGreen/30 transition-colors p-4 sm:p-5 flex flex-col sm:flex-row gap-4"
                        >
                          <div className="relative w-full sm:w-36 h-32 sm:h-28 rounded-xl overflow-hidden bg-slateDark border border-white/10 shrink-0 flex items-center justify-center">
                            {showImage && safeImg ? (
                              <img
                                src={safeImg}
                                alt={course.name}
                                className="w-full h-full object-cover"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [course.id]: true,
                                  }))
                                }
                              />
                            ) : (
                              <GraduationCap className="w-7 h-7 text-ecoGreen/80" />
                            )}
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                            <div>
                              <h3 className="text-base font-bold text-white font-heading break-words">
                                {course.name}
                              </h3>
                              <p className="text-xs text-softGrey mt-1 line-clamp-2 break-words whitespace-pre-line">
                                {course.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/5">
                              <a
                                href={safeLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-mono text-ecoGreen hover:underline truncate"
                              >
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{course.link}</span>
                              </a>

                              <button
                                type="button"
                                disabled={deletingId === course.id}
                                onClick={() => handleDeleteCourse(course)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/25 text-red-300 hover:bg-red-500/20 disabled:opacity-50 text-[11px] font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
                              >
                                {deletingId === course.id ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Trash2 className="w-3.5 h-3.5" />
                                )}
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
