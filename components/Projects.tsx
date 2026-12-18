import React from "react";
import { PROJECTS } from "../lib/object/constants";
import { Github, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import ProjectInfo from "./ProjectInfo";

const PROJECT_ORDER = [
  "RobinCreator",
  "Rohman Shop",
  "Sleep Penginapan",
  "Movie next",
  "Triton Token",
  "Evently Cms",
  "Profile",
  "To Do",
];

const Projects: React.FC = () => {
  const sortedProjects = [...PROJECTS]
    .sort((a, b) => {
      const indexA = PROJECT_ORDER.indexOf(a.title);
      const indexB = PROJECT_ORDER.indexOf(b.title);
      return (
        (indexA === -1 ? Number.MAX_SAFE_INTEGER : indexA) -
        (indexB === -1 ? Number.MAX_SAFE_INTEGER : indexB)
      );
    })
    .slice(0, 8);

  return (
    <section className="section-padding !px-4 sm:!px-6 lg:!px-8 flex flex-col items-center pt-0">
      <div className="text-center space-y-4 mb-16">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-medium text-foreground">
            Projects
          </h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 max-w-7xl w-full">
        {sortedProjects.map((project, idx) => (
          <div
            key={idx}
            className="glass rounded-2xl overflow-hidden group flex flex-col transition-transform duration-300 hover:-translate-y-1.5"
          >
            <div className="relative h-44 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 384px, (max-width: 1024px) 340px, 290px"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                {!project.disableCode && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code`}
                    className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Github size={14} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live demo`}
                  className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <h3 className="text-sm font-medium tracking-tight text-foreground line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-foreground/70 text-[11px] leading-relaxed font-light tracking-tight line-clamp-2">
                  {project.description}
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`text-[7px] px-2 py-0.5 rounded-full font-mono font-medium uppercase tracking-widest border ${
                        project.title === "ToDo"
                          ? "bg-primary/35 text-primary border-primary/40"
                          : "bg-primary/5 text-primary border-primary/30"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-1.5 pt-2">
                  {project.disableCode ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="flex items-center justify-center gap-1 px-1.5 py-1.5 bg-card rounded-full text-[9px] font-medium border border-border opacity-40 cursor-not-allowed"
                    >
                      <Github size={10} className="shrink-0" aria-hidden="true" />
                      Code
                    </button>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 px-1.5 py-1.5 bg-card hover:bg-muted rounded-full text-[9px] font-medium transition-all border border-border"
                    >
                      <Github size={10} className="shrink-0" aria-hidden="true" />
                      Code
                    </a>
                  )}
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 px-1.5 py-1.5 bg-card hover:bg-muted rounded-full text-[9px] font-medium transition-all border border-border"
                  >
                    <ArrowUpRight size={10} className="shrink-0" aria-hidden="true" />
                    Visit
                  </a>
                  <ProjectInfo projectTitle={project.title} />
                </div>
              </div>
            </div>
          </div>
        ))}

        {Array.from({ length: Math.max(0, 8 - sortedProjects.length) }).map(
          (_, idx) => (
            <div
              key={`empty-${idx}`}
              aria-hidden="true"
              className="hidden lg:block glass rounded-2xl min-h-[320px] h-full opacity-60 pointer-events-none"
            />
          )
        )}
      </div>
    </section>
  );
};

export default Projects;
