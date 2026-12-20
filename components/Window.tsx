"use client";

import React from "react";
import { createPortal } from "react-dom";
import { Sun, Moon, Palette, X } from "lucide-react";
import { useThemeStore } from "../lib/store";

interface WindowProps {
  isOpen: boolean;
  onClose: () => void;
}

const Window: React.FC<WindowProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useThemeStore();

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-settings-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-background/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass w-full max-w-sm max-h-[calc(100dvh-1.5rem)] overflow-y-auto p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-2xl border border-border"
      >
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <h2
            id="theme-settings-title"
            className="text-base sm:text-lg font-medium tracking-tight text-foreground"
          >
            Settings
          </h2>
          <button
            type="button"
            aria-label="Close theme settings"
            onClick={onClose}
            className="p-1.5 -mr-1.5 rounded-full text-muted-foreground hover:bg-default hover:text-foreground transition-colors cursor-pointer"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2 sm:space-y-2.5">
          <p className="text-muted-foreground text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] font-medium pl-1">
            Theme
          </p>
          <div
            role="group"
            aria-label="Theme"
            className="grid grid-cols-3 gap-0.5 sm:gap-1 p-1 bg-background/60 rounded-full border border-border"
          >
            {[
              { id: "light" as const, label: "White", icon: Sun },
              { id: "dark" as const, label: "Black", icon: Moon },
              { id: "plum" as const, label: "Purple", icon: Palette },
            ].map((item) => {
              const isActive = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setTheme(item.id)}
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 py-2 sm:px-3.5 sm:py-2 rounded-full transition-all duration-300 font-medium text-[9.5px] sm:text-[11px] md:text-xs tracking-wide sm:tracking-wider uppercase whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "text-muted-foreground hover:bg-default hover:text-foreground"
                  }`}
                >
                  <item.icon
                    className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0"
                    strokeWidth={isActive ? 2.5 : 2}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Window;
