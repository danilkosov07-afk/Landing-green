"use client";

import { useEffect, useState } from "react";

export function InteractiveCursor() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const move = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };
    const enter = () => setVisible(true);
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseenter", enter);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseenter", enter);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!mounted) return null;

  const style = { transform: `translate(${coords.x}px, ${coords.y}px)` };

  return (
    <>
      <div className="cursor-glow" style={{ ...style, opacity: visible ? 1 : 0 }} />
      <div className="cursor-dot" style={{ ...style, opacity: visible ? 1 : 0 }} />
    </>
  );
}
