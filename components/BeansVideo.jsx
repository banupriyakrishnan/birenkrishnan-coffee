'use client';

import { useEffect, useRef } from 'react';

/**
 * Silent falling-beans loop behind a section (the section needs `relative overflow-hidden`).
 * Runs by itself while on screen. Stays still for people whose device is set to reduced motion.
 */
export default function BeansVideo({ shade }) {
  const video = useRef(null);

  useEffect(() => {
    const v = video.current;
    v.muted = true; // browsers only allow autoplay when muted
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver((entries) => {
      if (entries.at(-1).isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <video
        ref={video}
        src="/hero-loop.mp4"
        poster="/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
      />
      {/* Calms the beans behind the text */}
      <div className={`absolute inset-0 ${shade}`} />
    </>
  );
}
