"use client";

import React from "react";

interface ScrollButtonProps {
  targetId: string;
  className?: string;
  children: React.ReactNode;
}

const ScrollButton: React.FC<ScrollButtonProps> = ({
  targetId,
  className,
  children,
}) => {
  return (
    <button
      type="button"
      onClick={() =>
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className={className}
    >
      {children}
    </button>
  );
};

export default ScrollButton;
