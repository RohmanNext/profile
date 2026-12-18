import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "plum";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const applyThemeClass = (theme: Theme) => {
  if (typeof window !== "undefined") {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark", "plum", "blue", "green");
    root.classList.add(theme);
    root.setAttribute("data-theme", theme);
  }
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "plum",
      setTheme: (theme) => {
        applyThemeClass(theme);
        set({ theme });
      },
    }),
    {
      name: "theme-storage",
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeClass(state.theme);
        }
      },
    }
  )
);

