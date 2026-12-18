"use client";

import React from "react";
import { Info, X } from "lucide-react";

interface StatusAlertProps {
  message: string;
  onClose: () => void;
  className?: string;
}

const StatusAlert: React.FC<StatusAlertProps> = ({
  message,
  onClose,
  className = "",
}) => {
  return (
    <div
      role="alert"
      className={`flex w-full flex-row items-center justify-between gap-3 px-4 py-3 shadow-lg glass backdrop-blur-[8px] rounded-3xl ${className}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Info size={14} className="shrink-0 text-primary" aria-hidden="true" />
        <p className="font-light text-xs text-foreground leading-snug">
          {message}
        </p>
      </div>
      <button
        type="button"
        aria-label="Close notification"
        onClick={onClose}
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xl p-1 bg-default/70 hover:bg-muted text-foreground transition-colors cursor-pointer"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
};

export default StatusAlert;
