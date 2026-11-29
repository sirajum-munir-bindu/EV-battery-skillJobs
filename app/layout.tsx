import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre | Intelligent Mobility & EV Innovation",
  description: "A proposed Bangladesh-based initiative connecting automotive intelligence, EV research, battery technology, charging infrastructure, engineering innovation and workforce development.",
  keywords: [
    "SkillJobs",
    "Daffodil Mechatronics Lab",
    "Global Mobility",
    "EV R&D Centre",
    "Mobility Intelligence",
    "Bangladesh EV",
    "Electric Vehicle Battery",
    "EV-SURE",
    "MobilityInsight",
    "MEF"
  ],
  authors: [{ name: "SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre" }],
  openGraph: {
    title: "SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre",
    description: "Bangladesh's Gateway to Intelligent Mobility and EV Innovation. Research. Engineer. Analyse. Innovate. Commercialise.",
    siteName: "SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-white antialiased selection:bg-cyanAccent selection:text-background min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
