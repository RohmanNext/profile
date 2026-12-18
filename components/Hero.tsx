"use client";

import React from "react";
import { motion } from "motion/react";
import {
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiBriefcase,
  FiMail,
  FiGrid,
} from "react-icons/fi";

import Image from "next/image";
import Link from "next/link";

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-transparent pb-8 md:pb-0 md:pt-12 lg:pt-20 xl:pt-24 2xl:pt-28">
      <div className="max-w-2xl w-full space-y-6">
        {/* Profile Image */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="relative mx-auto w-28 h-28 md:w-40 md:h-40"
        >
          <div className="absolute inset-0 rounded-full border-2 border-primary" />
          <div className="absolute inset-1 rounded-full overflow-hidden bg-card">
            <Image
              src="/next.png"
              alt="Muhammad Rachman"
              width={160}
              height={160}
              sizes="(max-width: 768px) 112px, 160px"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              priority
            />
          </div>
        </motion.div>

        {/* Name and Title */}
        <div className="space-y-3">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-4xl font-medium tracking-tighter text-foreground"
          >
            Muhammad Rachman
          </motion.h1>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center gap-2 text-primary font-medium"
          >
            <FiBriefcase size={14} aria-hidden="true" />
            <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase">
              Fullstack Web Developer
            </span>
          </motion.div>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-foreground/70 max-w-md mx-auto leading-relaxed text-[10px] md:text-xs"
          >
            Building modern web applications that are responsive, efficient, and
            focused on user experience.
          </motion.p>
        </div>

        {/* Buttons */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("experience")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all shadow-lg shadow-primary/20 cursor-pointer"
            >
              <FiGrid size={13} aria-hidden="true" />
              My Project
            </button>
            <Link
              href="/cv"
              className="flex items-center gap-1.5 bg-card hover:bg-muted text-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all border border-border cursor-pointer"
            >
              Download CV
            </Link>
          </div>

          <button
            type="button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-full text-[11px] font-medium transition-all shadow-lg shadow-primary/20 cursor-pointer"
          >
            <FiMail size={13} aria-hidden="true" />
            Contact Me
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center gap-3 pt-1"
        >
          {[
            {
              icon: FiGithub,
              href: "https://github.com/RohmanNext",
              label: "GitHub Profile",
            },
            {
              icon: FiLinkedin,
              href: "https://www.linkedin.com/in/muhammad-rachman-12a556423/",
              label: "LinkedIn Profile",
            },
            {
              icon: FiGlobe,
              href: "https://rohman-profile.vercel.app",
              label: "Portfolio Website",
            },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="p-2.5 bg-card hover:bg-primary/20 text-primary rounded-full transition-all duration-300 border border-border shadow-lg"
            >
              <social.icon size={16} aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
