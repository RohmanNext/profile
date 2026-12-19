import React from "react";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import HydrationWrapper from "../components/HydrationWrapper";
import CursorLoader from "../components/CursorLoader";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

function resolveSiteUrl(): string {
  const rawUrl = process.env.APP_URL;
  if (rawUrl) {
    try {
      return new URL(rawUrl).origin;
    } catch {
      // Fallback when APP_URL is a placeholder or invalid
    }
  }
  return "https://rohman-profile.vercel.app";
}

const siteUrl = resolveSiteUrl();
const pageTitle = "Muhammad Rachman – Fullstack Web Developer Portfolio";
const pageDescription =
  "Explore Muhammad Rachman's Fullstack Web Developer portfolio, featuring Next.js, React, and TypeScript projects, skills, experience, and downloadable CV.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#1C0D12" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "Muhammad Rachman",
    "Fullstack Web Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Web Portfolio",
  ],
  authors: [{ name: "Muhammad Rachman", url: siteUrl }],
  creator: "Muhammad Rachman",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Muhammad Rachman Portfolio",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/next.png",
        width: 960,
        height: 1280,
        alt: "Muhammad Rachman – Fullstack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/next.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Rachman",
  jobTitle: "Fullstack Web Developer",
  url: siteUrl,
  description: pageDescription,
  sameAs: [
    "https://github.com/RohmanNext",
    "https://www.linkedin.com/in/muhammad-rachman-12a556423/",
    "https://rohman-profile.vercel.app",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
  ],
};

const RootLayout: React.FC<Readonly<{ children: React.ReactNode }>> = ({
  children,
}) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem('theme-storage');var t=s?JSON.parse(s).state.theme:'plum';if(!['light','dark','plum'].includes(t))t='plum';document.documentElement.classList.remove('light','dark','plum');document.documentElement.classList.add(t);document.documentElement.setAttribute('data-theme',t);}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
      </head>
      <body
        className={`${plusJakartaSans.className} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
        suppressHydrationWarning
      >
        <HydrationWrapper>
          <CursorLoader />
          {children}
        </HydrationWrapper>
      </body>
    </html>
  );
};

export default RootLayout;
