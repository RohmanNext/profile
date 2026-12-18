"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Info } from "lucide-react";

const ProjectDetailModal = dynamic(() => import("./ProjectDetailModal"), {
  ssr: false,
});

interface ProjectInfoProps {
  projectTitle: string;
}

const ProjectInfo: React.FC<ProjectInfoProps> = ({ projectTitle }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="col-span-2 lg:col-span-1 flex items-center justify-center gap-1 px-1.5 py-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-[9px] font-medium transition-all shadow-xl shadow-primary/10 cursor-pointer"
      >
        <Info size={10} className="shrink-0" aria-hidden="true" />
        Info
      </button>
      {isOpen && (
        <ProjectDetailModal
          projectTitle={projectTitle}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default ProjectInfo;
