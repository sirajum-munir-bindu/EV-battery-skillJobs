"use client";

import React, { useState, useEffect, useCallback } from "react";
import type { Course } from "@/data/courses";
import { ArrowRight, BookOpen, GraduationCap, Loader2 } from "lucide-react";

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

function getSafeHref(url: string): string {
  return normalizeCourseUrl(url) ?? "#courses";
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

export default function CoursesSection() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(true);
  const [coursesError, setCoursesError] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const loadCourses = useCallback(async () => {
    setIsLoadingCourses(true);
    setCoursesError(null);
    try {
      const res = await fetch("/api/courses", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Could not load courses right now.");
      }
      const data = (await res.json()) as { courses?: Course[] };
      setCourses(Array.isArray(data.courses) ? data.courses : []);
    } catch (err) {
      setCoursesError(
        err instanceof Error ? err.message : "Could not load courses right now."
      );
    } finally {
      setIsLoadingCourses(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  return (
    <div id="courses" className="mb-16 scroll-mt-24">
      {/* Header Row — Viewer-only */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Courses & Training Programs</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight">
          Featured Courses
        </h3>
        <p className="text-sm text-softGrey mt-1.5 font-editorial max-w-2xl">
          Explore our EV engineering, battery diagnostics, and intelligent mobility training programs.
        </p>
      </div>

      {/* Courses Grid, Loading, Error, or Empty State */}
      {isLoadingCourses ? (
        <div className="glass-panel rounded-2xl border border-white/10 p-10 text-center flex items-center justify-center gap-2.5 text-sm text-softGrey">
          <Loader2 className="w-4 h-4 text-ecoGreen animate-spin" />
          <span>Loading courses...</span>
        </div>
      ) : coursesError ? (
        <div className="glass-panel rounded-2xl border border-red-500/30 bg-red-500/5 p-8 text-center">
          <p className="text-sm text-red-300 mb-4">{coursesError}</p>
          <button
            type="button"
            onClick={loadCourses}
            className="px-4 py-2 rounded-xl bg-slateDark border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:border-ecoGreen/50 transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      ) : courses.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-dashed border-white/15 p-10 sm:p-12 text-center">
          <div className="w-12 h-12 rounded-xl bg-ecoGreen/10 border border-ecoGreen/30 flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-6 h-6 text-ecoGreen" />
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white uppercase font-heading mb-2">
            No Courses Available Yet
          </h4>
          <p className="text-xs sm:text-sm text-softGrey max-w-md mx-auto">
            Upcoming EV engineering and mobility training courses will appear here once published.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const href = getSafeHref(course.link);
            const safeImg = getSafeImageSrc(course.image);
            const showImage = Boolean(safeImg) && !failedImages[course.id];

            return (
              <article
                key={course.id}
                className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between border border-white/10 hover:border-ecoGreen/40 transition-all duration-300 group hover:-translate-y-1 shadow-xl"
              >
                {/* Top Visual Banner with optional course picture */}
                <div className="relative h-44 bg-gradient-to-br from-slateDark via-[#132229] to-[#0E1918] border-b border-white/5 overflow-hidden flex items-center justify-center">
                  {showImage && safeImg ? (
                    <>
                      <img
                        src={safeImg}
                        alt={course.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [course.id]: true }))
                        }
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 via-[#0D1117]/20 to-[#0D1117]/30 pointer-events-none" />
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,rgba(34,197,94,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,197,94,0.12)_1px,transparent_1px)] bg-[size:24px_24px]" />
                      <div className="w-12 h-12 rounded-2xl bg-ecoGreen/10 border border-ecoGreen/30 flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform">
                        <GraduationCap className="w-6 h-6 text-ecoGreen" />
                      </div>
                    </>
                  )}

                  {/* Top-left Status Badge */}
                  <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-full bg-[#0D1117]/85 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-wider text-ecoGreen">
                    Training Course
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-ecoGreen/90 mb-2">
                      SkillJobs Course
                    </div>
                    <h4 className="text-lg font-bold text-white font-heading leading-snug mb-3 group-hover:text-ecoGreen transition-colors break-words">
                      {course.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-softGrey leading-relaxed mb-6 break-words whitespace-pre-line">
                      {course.description}
                    </p>
                  </div>

                  {/* Footer Row */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-softGrey/70">
                      Course Link
                    </span>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-ecoGreen transition-colors shrink-0"
                    >
                      <span>View Course Details</span>
                      <ArrowRight className="w-3.5 h-3.5 text-ecoGreen transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
