import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const runtime = "edge";
export const alt = SITE_CONFIG.name;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #0D1117 0%, #0F1D1B 55%, #0B1728 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(34, 197, 94, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(34, 197, 94, 0.12)",
              border: "1px solid rgba(34, 197, 94, 0.35)",
              color: "#22C55E",
              fontSize: 18,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            EV Battery SkillJobs · Bangladesh EV Research &amp; Training
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#9CA3AF",
            }}
          >
            {SITE_CONFIG.email}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            SkillJobs–Daffodil Mobility Intelligence &amp; EV R&amp;D Centre
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#CBD5E1",
              lineHeight: 1.4,
              maxWidth: "980px",
            }}
          >
            Automotive Intelligence, EV Battery Research, Charging
            Infrastructure, Engineering Innovation &amp; Certified Training
            Courses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div style={{ display: "flex", gap: "40px" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#22C55E" }}>
                10
              </span>
              <span style={{ fontSize: 16, color: "#9CA3AF" }}>
                Research Workstreams
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#22C55E" }}>
                5
              </span>
              <span style={{ fontSize: 16, color: "#9CA3AF" }}>
                R&amp;D Lab Divisions
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#22C55E" }}>
                9
              </span>
              <span style={{ fontSize: 16, color: "#9CA3AF" }}>
                Career Pathways
              </span>
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#22C55E",
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            Research · Engineer · Innovate
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
