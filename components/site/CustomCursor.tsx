"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      setHovering(Boolean(target.closest("a,button,input,textarea,select")));
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden rounded-full border border-champagne/45 mix-blend-screen transition-[width,height,opacity] duration-200 lg:block"
      style={{
        width: hovering ? 54 : 28,
        height: hovering ? 54 : 28,
        opacity: hovering ? 0.95 : 0.55,
        transform: `translate3d(${position.x - (hovering ? 27 : 14)}px, ${position.y - (hovering ? 27 : 14)}px, 0)`,
        boxShadow: hovering ? "0 0 45px rgba(216,187,128,.34)" : "0 0 22px rgba(185,133,143,.18)"
      }}
    />
  );
}
