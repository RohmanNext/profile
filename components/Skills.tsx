import React from "react";
import { SKILLS } from "../lib/object/constants";

const Skills: React.FC = () => {
  return (
    <section className="section-padding flex flex-col items-center pt-0">
      <div className="text-center space-y-4 mb-16">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-medium text-foreground">
            Skills
          </h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </div>

      <div className="max-w-4xl w-full space-y-16">
        {SKILLS.map((category, idx) => (
          <div key={idx} className="space-y-8">
            <h3 className="text-center text-primary font-medium text-lg tracking-wide">
              {category.category}
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {category.items.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="glass p-3 rounded-4xl w-[110px] flex flex-col items-center gap-4 group relative overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-2 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium text-base group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner">
                    {skill.icon}
                  </div>
                  <div className="text-center relative z-10">
                    <p className="font-medium text-[10px] mb-2 tracking-tight">
                      {skill.name}
                    </p>
                    <p className="inline-block text-[8px] text-primary font-mono font-medium bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/30 uppercase tracking-widest">
                      {skill.experience}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
