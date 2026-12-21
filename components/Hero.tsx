import React from "react";
import {
  Github,
  Linkedin,
  Globe,
  Briefcase,
  Mail,
  LayoutGrid,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ScrollButton from "./ScrollButton";

const SOCIAL_LINKS = [
  {
    icon: Github,
    href: "https://github.com/RohmanNext",
    label: "GitHub Profile",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/muhammad-rachman-12a556423/",
    label: "LinkedIn Profile",
  },
  {
    icon: Globe,
    href: "https://rohman-profile.vercel.app",
    label: "Portfolio Website",
  },
];

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-transparent pb-8 md:pb-0 md:pt-12 lg:pt-20 xl:pt-24 2xl:pt-28">
      <div className="max-w-2xl w-full space-y-6">
        {/* Profile Image */}
        <div className="relative mx-auto w-28 h-28 md:w-40 md:h-40">
          <div className="absolute inset-0 rounded-full border-2 border-primary" />
          <div className="absolute inset-1 rounded-full overflow-hidden bg-card">
            <Image
              src="/next.png"
              alt="Muhammad Rachman"
              width={960}
              height={1280}
              sizes="(max-width: 768px) 112px, 160px"
              className="w-full h-full object-cover"
              decoding="sync"
              fetchPriority="high"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Name and Title */}
        <div className="space-y-3">
          <h1 className="text-2xl md:text-4xl font-medium tracking-tighter text-foreground">
            Muhammad Rachman
          </h1>

          <div className="flex items-center justify-center gap-2 text-primary font-medium">
            <Briefcase size={14} aria-hidden="true" />
            <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase">
              Fullstack Web Developer
            </span>
          </div>

          <p className="text-foreground/70 max-w-md mx-auto leading-relaxed text-[10px] md:text-xs">
            Building modern web applications that are responsive, efficient, and
            focused on user experience.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-2">
            <ScrollButton
              targetId="experience"
              className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all shadow-lg shadow-primary/20 cursor-pointer"
            >
              <LayoutGrid size={13} aria-hidden="true" />
              My Project
            </ScrollButton>
            <Link
              href="/cv"
              prefetch={false}
              className="flex items-center gap-1.5 bg-card hover:bg-muted text-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all border border-border cursor-pointer"
            >
              Download CV
            </Link>
          </div>

          <ScrollButton
            targetId="contact"
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-full text-[11px] font-medium transition-all shadow-lg shadow-primary/20 cursor-pointer"
          >
            <Mail size={13} aria-hidden="true" />
            Contact Me
          </ScrollButton>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-3 pt-1">
          {SOCIAL_LINKS.map((social, idx) => (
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
        </div>
      </div>
    </section>
  );
};

export default Hero;
