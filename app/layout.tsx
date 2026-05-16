import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hiring Red Flag Detector – AI Resume Scanner",
  description: "AI-powered resume and LinkedIn profile red flag scanner for startup founders and HR teams. Detect employment gaps, skill mismatches, and inconsistencies instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7ae7142d-6ec8-4f5e-9ebe-7895d419cfb1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
