"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState<"default" | "hover" | "click" | "text">("default");
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 22, stiffness: 400, mass: 0.5 };
  const dotSpringConfig = { damping: 40, stiffness: 600, mass: 0.2 };

  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);
  const dotX = useSpring(cursorX, dotSpringConfig);
  const dotY = useSpring(cursorY, dotSpringConfig);

  useEffect(() => {
    const isTouchDevice = () => "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice()) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest("[data-cursor='hover']")
      ) {
        setCursorState("hover");
      } else if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"
      ) {
        setCursorState("text");
      } else {
        setCursorState("default");
      }
    };

    const handleMouseDown = () => setCursorState("click");
    const handleMouseUp = () => setCursorState("default");
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, visible]);

  const ringSize = cursorState === "hover" ? 52 : cursorState === "click" ? 20 : 36;
  const ringOpacity = cursorState === "hover" ? 0.6 : 0.35;
  const dotSize = cursorState === "click" ? 14 : cursorState === "hover" ? 6 : 8;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden>
      {/* Outer ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: ringSize,
          height: ringSize,
          opacity: visible ? ringOpacity : 0,
          borderColor: cursorState === "hover" ? "#C4A882" : "#8B6F61",
          backgroundColor: cursorState === "hover" ? "rgba(196,168,130,0.08)" : "transparent",
          mixBlendMode: "multiply" as const,
        }}
        animate={{ width: ringSize, height: ringSize }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="fixed border-2 rounded-full"
      />

      {/* Inner dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: dotSize,
          height: dotSize,
          opacity: visible ? 1 : 0,
          backgroundColor: cursorState === "text" ? "#8B6F61" : "#2C2C2C",
        }}
        animate={{ width: dotSize, height: dotSize }}
        transition={{ type: "spring", damping: 25, stiffness: 400 }}
        className="fixed rounded-full"
      />
    </div>
  );
}
