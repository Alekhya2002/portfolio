"use client";
import { useEffect, useState } from "react";

export default function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="rotator" aria-live="off">
      <span key={i} className="rotator-word">{words[i]}</span>
    </span>
  );
}
