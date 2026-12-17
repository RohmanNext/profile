import React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import HydrationWrapper from "../components/HydrationWrapper";
import CustomCursor from "../components/CustomCursor";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Rohman Profile",
  description:
    "A minimalist, Apple-style glassmorphism portfolio website for a Full Stack Web Developer.",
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
      </head>
      <body
        className={`${plusJakartaSans.className} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
        suppressHydrationWarning
      >
        <HydrationWrapper>
          <CustomCursor />
          {children}
        </HydrationWrapper>
      </body>
    </html>
  );
};

export default RootLayout;
