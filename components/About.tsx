"use client";

import React from "react";
import { motion } from "motion/react";
import { FiAward } from "react-icons/fi";

const About: React.FC = () => {
  return (
    <section className="section-padding min-h-screen flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center space-y-4 mb-12"
      >
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-medium text-foreground">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </motion.div>

      <div className="flex flex-col gap-6 max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-6 md:p-8 rounded-3xl space-y-5 relative overflow-hidden border border-border"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
          <p className="text-foreground/80 leading-relaxed text-xs md:text-sm font-light text-center tracking-tight">
            I am{" "}
            <span className="text-foreground font-medium">
              Muhammad Rachman
            </span>{" "}
            — a Fullstack Web Developer building fast, clean web apps with
            React, Next.js, and TypeScript.
          </p>
          <p className="text-foreground/70 leading-relaxed text-xs md:text-sm font-light text-center tracking-tight">
            Focused on scalable API integration, state management, and modern UI
            architecture.
          </p>
          <p className="text-foreground/60 leading-relaxed text-xs md:text-sm font-light text-center tracking-tight">
            Off the clock: I enjoy playing basketball, typing on my laptop,
            playing Roblox with friends, and more.
          </p>
          <div className="pt-1 text-center">
            <button
              onClick={() =>
                document
                  .getElementById("skills")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-primary font-medium hover:underline underline-offset-8 decoration-1 transition-all text-xs cursor-pointer"
            >
              View Skills
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass p-5 rounded-3xl flex flex-col items-center justify-center space-y-2.5 border border-primary/20 max-w-xs mx-auto w-full"
        >
          <div className="p-3 bg-primary/10 rounded-xl text-primary shadow-inner border border-primary/30">
            <FiAward size={22} />
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl font-medium tracking-tighter">0+</h3>
            <p className="text-muted-foreground font-medium uppercase tracking-widest text-[8px]">
              Years Work Experience
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
