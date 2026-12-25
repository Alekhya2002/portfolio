"use client";
import { useEffect, useState } from "react";
import { withBase } from "@/lib/base";

// Drop your photo at public/photo.jpg and it appears here. Until then, initials show.
export default function Avatar({ name }: { name: string }) {
  const [loaded, setLoaded] = useState(false);
  const src = withBase("/photo.jpg");
  const initials = name.split(" ").map((p) => p[0]).join("");

  useEffect(() => {
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = src;
  }, [src]);

  return (
    <div className="avatar">
      {loaded ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Portrait of ${name}`} />
      ) : (
        <span className="avatar-initials" aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}
