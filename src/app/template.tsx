"use client";

import { useEffect, useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="transition-all duration-500 will-change-transform"
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: entered ? 1 : 0,
        transform: entered ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
      }}
    >
      {children}
    </div>
  );
}
