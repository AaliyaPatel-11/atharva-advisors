"use client";

import { useEffect, useRef, useState } from "react";

interface SplitTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  mode?: "words" | "chars";
  delayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
}

/**
 * Editorial masked reveal animation for headlines and phrases.
 * Words or letters slide cleanly upward into view on scroll or mount.
 */
export function SplitTextReveal({
  text,
  as: Tag = "h2",
  className = "",
  mode = "words",
  delayMs = 0,
  staggerMs = 45,
  immediate = false,
}: SplitTextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const tokens =
    mode === "chars"
      ? text.split("").map((ch) => (ch === " " ? "\u00A0" : ch))
      : text.split(" ");

  return (
    <Tag ref={ref as never} className={className}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ marginRight: mode === "words" && idx < tokens.length - 1 ? "0.28em" : undefined }}
        >
          <span
            className="inline-block transition-all duration-700 will-change-transform"
            style={{
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${delayMs + idx * staggerMs}ms`,
              transform: visible ? "translate3d(0, 0%, 0)" : "translate3d(0, 110%, 0)",
              opacity: visible ? 1 : 0,
            }}
          >
            {token}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 will-change-transform ${className}`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delayMs}ms`,
        transform: visible ? "translate3d(0, 0px, 0)" : "translate3d(0, 26px, 0)",
        opacity: visible ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}
