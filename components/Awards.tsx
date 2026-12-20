import React from "react";
import { ArrowUpRight } from "lucide-react";
import { AWARDS } from "../lib/object/constants";
import LazyImage from "./LazyImage";

const Awards: React.FC = () => {
  return (
    <section className="section-padding flex flex-col items-center pt-0 relative">
      <div className="text-center space-y-4 mb-16">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-medium text-foreground">
            Awards
          </h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-6 max-w-4xl w-full">
        {AWARDS.map((award, idx) => (
          <div
            key={idx}
            className="glass rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 w-full sm:w-[calc(50%-12px)] max-w-[260px]"
          >
            <div className="relative h-44 overflow-hidden">
              <LazyImage
                src={award.image}
                alt={award.title}
                sizes="260px"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-4 text-center space-y-3">
              <h3 className="font-medium text-sm tracking-tight">
                {award.title}
              </h3>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex items-center gap-1.5 bg-transparent text-muted-foreground/70 px-4 py-2 rounded-full text-[11px] font-medium border border-dashed border-muted-foreground/30 cursor-not-allowed"
              >
                <ArrowUpRight size={13} aria-hidden="true" />
                View File
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Awards;
