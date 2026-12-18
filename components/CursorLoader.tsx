"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });

const CursorLoader: React.FC = () => {
  const [canShow, setCanShow] = useState(false);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    const enableCursor = () => setCanShow(true);

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(enableCursor, {
        timeout: 1200,
      });
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = window.setTimeout(enableCursor, 200);
    return () => window.clearTimeout(timerId);
  }, []);

  if (!canShow) return null;

  return <CustomCursor />;
};

export default CursorLoader;
