"use client";

import React, { useEffect, useRef, useState } from "react";

const CustomCursor: React.FC = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const currentPosRef = useRef({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    const bodyZoom =
      parseFloat(window.getComputedStyle(document.body).zoom || "1") || 1;
    const target = { x: -100, y: -100 };
    const current = currentPosRef.current;
    let rafId: number | null = null;
    let hasMoved = false;
    let visible = false;

    const updatePosition = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        current.x = target.x;
        current.y = target.y;
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty("--cursor-x", `${current.x}px`);
          spotlightRef.current.style.setProperty("--cursor-y", `${current.y}px`);
        }
        rafId = null;
        return;
      }

      current.x += dx * 0.16;
      current.y += dy * 0.16;

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--cursor-x", `${current.x}px`);
        spotlightRef.current.style.setProperty("--cursor-y", `${current.y}px`);
      }

      rafId = window.requestAnimationFrame(updatePosition);
    };

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX / bodyZoom;
      target.y = e.clientY / bodyZoom;

      if (!hasMoved) {
        current.x = target.x;
        current.y = target.y;
        hasMoved = true;
      }

      if (!visible) {
        visible = true;
        setIsVisible(true);
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseLeave = () => {
      if (visible) {
        visible = false;
        setIsVisible(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible && spotlightRef.current) {
      spotlightRef.current.style.setProperty(
        "--cursor-x",
        `${currentPosRef.current.x}px`
      );
      spotlightRef.current.style.setProperty(
        "--cursor-y",
        `${currentPosRef.current.y}px`
      );
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 opacity-100"
      style={{
        background:
          "radial-gradient(140px circle at var(--cursor-x, -100px) var(--cursor-y, -100px), color-mix(in srgb, var(--accent) 4.5%, transparent), transparent 65%)",
      }}
    />
  );
};

export default CustomCursor;
