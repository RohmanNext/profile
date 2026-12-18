"use client";

import React from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import StatusAlert from "./StatusAlert";

const AwardTrigger: React.FC = () => {
  const [showAlert, setShowAlert] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleAlert = () => {
    setShowAlert(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShowAlert(false), 4000);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAlert}
        className="inline-flex items-center gap-1.5 bg-card hover:bg-muted text-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all border border-border cursor-pointer"
      >
        <ArrowUpRight size={13} aria-hidden="true" />
        View File
      </button>

      {showAlert &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] w-full max-w-xs px-3">
            <StatusAlert
              message="Sorry, this file is private and cannot be accessed."
              onClose={() => setShowAlert(false)}
            />
          </div>,
          document.body
        )}
    </>
  );
};

export default AwardTrigger;
