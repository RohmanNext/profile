import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curriculum Vitae – Muhammad Rachman | Fullstack Developer",
  description:
    "View and download the ATS-friendly Curriculum Vitae of Muhammad Rachman, Fullstack Web Developer specializing in Next.js, React, TypeScript, and Node.js.",
  alternates: {
    canonical: "/cv",
  },
  openGraph: {
    type: "profile",
    title: "Curriculum Vitae – Muhammad Rachman | Fullstack Developer",
    description:
      "View and download the ATS-friendly Curriculum Vitae of Muhammad Rachman, Fullstack Web Developer specializing in Next.js, React, TypeScript, and Node.js.",
    url: "/cv",
  },
  twitter: {
    card: "summary_large_image",
    title: "Curriculum Vitae – Muhammad Rachman | Fullstack Developer",
    description:
      "View and download the ATS-friendly Curriculum Vitae of Muhammad Rachman, Fullstack Web Developer.",
  },
};

export default function CvLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
