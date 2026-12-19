import type { Metadata } from "next";
import { isAdminAuthConfigured, isAdminRequest } from "@/lib/auth";
import { readCourses } from "@/lib/courses-store";
import AdminPortal from "@/components/AdminPortal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | SkillJobs–Daffodil EV R&D Centre",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const isAdmin = isAdminRequest();
  const configured = isAdminAuthConfigured();
  const requiresUsername = Boolean(
    process.env.ADMIN_USERNAME && process.env.ADMIN_USERNAME.trim().length > 0
  );
  const courses = isAdmin ? await readCourses() : [];

  return (
    <AdminPortal
      initialIsAdmin={isAdmin}
      initialConfigured={configured}
      initialRequiresUsername={requiresUsername}
      initialCourses={courses}
    />
  );
}
