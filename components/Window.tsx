"use client";

import React from "react";
import { createPortal } from "react-dom";
import { Sun, Moon, Droplet, X } from "lucide-react";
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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-sm"
    >
      <div className="glass backdrop-sm p-6 sm:p-8 md:p-10 rounded-[20px] sm:rounded-[30px] md:rounded-[40px] max-w-[90vw] sm:max-w-xl w-full relative shadow-2xl">
        <button
          type="button"
          aria-label="Close theme settings"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 hover:bg-white/10 rounded-full transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="text-center space-y-2 mb-6 sm:mb-8">
          <h2
            id="theme-settings-title"
            className="text-lg sm:text-xl md:text-2xl font-medium text-foreground"
          >
            Theme Settings
          </h2>
          <div className="w-10 h-1 sm:w-12 sm:h-1 bg-primary/40 mx-auto rounded-full mt-3 sm:mt-4" />
        </div>
        <div className="flex justify-center">
          <div className="flex flex-wrap justify-center p-2 px-3 bg-white/5 rounded-full border border-border backdrop-blur-2xl shadow-inner gap-2 sm:gap-3 max-w-3xl">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-500 font-medium text-[10px] sm:text-xs md:text-sm tracking-widest cursor-pointer ${
                theme === "light"
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/40 scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Sun size={16} aria-hidden="true" />
              <span>White</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-500 font-medium text-[10px] sm:text-xs md:text-sm tracking-widest cursor-pointer ${
                theme === "dark"
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/40 scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Moon size={16} aria-hidden="true" />
              <span>Black</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme("plum")}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-500 font-medium text-[10px] sm:text-xs md:text-sm tracking-widest cursor-pointer ${
                theme === "plum"
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/40 scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Droplet size={16} aria-hidden="true" />
              <span>Purple</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Window;
