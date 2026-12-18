"use client";

import React from "react";
import { motion } from "motion/react";
import { DOCUMENTATION } from "../lib/object/constants";
import { FiArrowUpRight } from "react-icons/fi";

const Documentation: React.FC = () => {
  return (
    <section id="documentation" className="section-padding min-h-screen flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center space-y-4 mb-12"
      >
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-medium text-foreground">Documentation</h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </motion.div>

      <div className="max-w-5xl w-full flex flex-wrap justify-center gap-6">
        {DOCUMENTATION.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-6 rounded-3xl space-y-4 border border-border hover:border-primary/40 transition-all group w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)]"
          >
            <h3 className="text-primary font-medium text-lg tracking-wide">
              {item.category}
            </h3>
            
            <div className="space-y-3">
              {item.links.map((link, lIdx) => (
                <a
                  key={lIdx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2 rounded-full bg-card hover:bg-muted text-foreground hover:text-primary transition-all border border-border group/link"
                >
                  <span className="text-[11px] font-light truncate mx-1">{link.title}</span>
                  <FiArrowUpRight size={13} className="shrink-0 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Documentation;
