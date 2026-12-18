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
    const elements = document.querySelectorAll("[bis_skin_checked]");
    elements.forEach((el) => {
      el.removeAttribute("bis_skin_checked");
    });
  }, []);

  return <>{children}</>;
};

export default HydrationWrapper;
