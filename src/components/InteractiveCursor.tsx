"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "pointer" | "label" | "text";

export function InteractiveCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-enabled");

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelTarget = target.closest("[data-cursor-label]") as HTMLElement | null;
      if (labelTarget) {
        const customLabel = labelTarget.getAttribute("data-cursor-label") || "VIEW";
        setMode("label");
        setLabel(customLabel);
        return;
      }

      const textTarget = target.closest("input, textarea") as HTMLElement | null;
      if (textTarget) {
        setMode("text");
        setLabel("");
        return;
      }

      const interactiveTarget = target.closest(
        'a, button, [role="button"], summary, select, [data-cursor="pointer"]'
      ) as HTMLElement | null;

      if (interactiveTarget) {
        setMode("pointer");
        setLabel("");
      } else {
        setMode("default");
        setLabel("");
      }
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const render = () => {
      // Smooth spring interpolation for outer ring
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!enabled) return null;

  const isPointer = mode === "pointer";
  const isLabel = mode === "label";
  const isText = mode === "text";

  return (
    <>
      {/* Subtle champagne ambient aura following the cursor */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9997] rounded-full transition-opacity duration-300"
        style={{
          width: isLabel || isPointer ? "180px" : "120px",
          height: isLabel || isPointer ? "180px" : "120px",
          opacity: visible && !isText ? (isPointer || isLabel ? 0.22 : 0.1) : 0,
          background:
            "radial-gradient(circle, rgba(185,150,101,0.55) 0%, rgba(52,47,89,0.18) 45%, transparent 72%)",
        }}
      />

      {/* Outer trailing ring / pill */}
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity,transform] duration-200 ease-out"
        style={{
          opacity: visible && !isText ? 1 : 0,
          width: isLabel ? "78px" : isPointer ? "46px" : "34px",
          height: isLabel ? "34px" : isPointer ? "46px" : "34px",
          backgroundColor: isLabel
            ? "rgba(185, 150, 101, 0.94)"
            : isPointer
              ? "rgba(185, 150, 101, 0.14)"
              : "transparent",
          border: isLabel
            ? "1px solid #B99665"
            : isPointer
              ? "1.5px solid #B99665"
              : "1.5px solid rgba(185, 150, 101, 0.72)",
          boxShadow: isLabel
            ? "0 8px 24px rgba(22, 33, 52, 0.25)"
            : "0 0 0 1px rgba(22, 33, 52, 0.08)",
          scale: pressed ? "0.84" : "1",
        }}
      >
        {isLabel && (
          <span className="text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
            {label}
          </span>
        )}
      </div>

      {/* Precision inner dot */}
      <div
        ref={innerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-[width,height,opacity,background-color] duration-150"
        style={{
          opacity: visible && !isLabel && !isText ? 1 : 0,
          width: pressed ? "10px" : isPointer ? "5px" : "7px",
          height: pressed ? "10px" : isPointer ? "5px" : "7px",
          backgroundColor: isPointer ? "#162134" : "#B99665",
          boxShadow: "0 0 0 1.5px rgba(255,255,255,0.8)",
        }}
      />
    </>
  );
}
