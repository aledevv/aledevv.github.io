"use client";

import { useEffect, useRef } from "react";

// Loads and plays only while it is near the screen, so the page opens fast
export function ProjectVideo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (still) {
          if (entry.isIntersecting) video.preload = "auto";
        } else if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} aria-label={alt} preload="none" loop muted playsInline className={className} />;
}
