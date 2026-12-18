"use client";

import React, { ReactNode, useEffect } from "react";

/**
 * HydrationWrapper cleans up DOM attributes injected by browser extensions
 * without blocking initial SSR or first contentful paint.
 */
interface HydrationWrapperProps {
  children: ReactNode;
}

const HydrationWrapper: React.FC<HydrationWrapperProps> = ({ children }) => {
  useEffect(() => {
    const cleanup = () => {
      document.querySelectorAll("[bis_skin_checked]").forEach((el) => {
        el.removeAttribute("bis_skin_checked");
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(cleanup, { timeout: 1000 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = window.setTimeout(cleanup, 150);
    return () => window.clearTimeout(timerId);
  }, []);

  return <>{children}</>;
};

export default HydrationWrapper;
