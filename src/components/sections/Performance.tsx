"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TRAIL = [0.28, 0.18, 0.1]; // ghost copies, fading

/**
 * Section 7 — performance: the floor becomes a perspective track, speed
 * lines stream past, and the shoe accelerates ahead of ghost trails
 * while particles stream off its heel.
 */
export default function Performance() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
        defaults: { ease: "none" },
      });

      tl
        // the world builds: track floor rises, headline in
        .fromTo(".pf-floor", { opacity: 0, yPercent: 20 }, { opacity: 1, yPercent: 0, duration: 0.14, ease: "power2.out" }, 0)
        .fromTo(".pf-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1, ease: "power3.out" }, 0.05)
        // launch: shoe tilts and accelerates left → right, camera "follows" via bg motion
        .fromTo(".pf-shoe-group", { x: "-32vw" }, { x: "26vw", duration: 0.62, ease: "power2.in" }, 0.16)
        .fromTo(".pf-shoe-group", { rotate: 0 }, { rotate: -9, duration: 0.2, ease: "power2.out" }, 0.2)
        // speed lines stream opposite the motion, ramping up
        .fromTo(".pf-line", { xPercent: 120, opacity: 0 }, {
          xPercent: -240, opacity: 0.85, duration: 0.5,
          stagger: { each: 0.03, repeat: 1 }, ease: "power1.in",
        }, 0.22)
        // ghost trails lag behind the shoe
        .fromTo(".pf-ghost", { x: 0, opacity: 0 }, {
          x: (i) => `${-8 - i * 7}vw`,
          opacity: (i) => TRAIL[i],
          duration: 0.4, ease: "power2.out", stagger: 0.02,
        }, 0.42)
        // particle exhaust
        .fromTo(".pf-spark", { x: 0, y: 0, opacity: 0 }, {
          x: (i) => -120 - (i % 7) * 60,
          y: (i) => ((i % 3) - 1) * 46,
          opacity: 0.9,
          duration: 0.3, stagger: 0.012, ease: "power1.out",
        }, 0.5)
        .to(".pf-spark", { opacity: 0, duration: 0.12 }, 0.82)
        // exit: everything calms for the showcase handoff
        .to(".pf-line", { opacity: 0, duration: 0.1 }, 0.86)
        .to(".pf-ghost", { opacity: 0, duration: 0.1 }, 0.86);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[350vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* futuristic track floor */}
        <div className="pf-floor track-floor" />
        <div className="glow-blob left-1/2 top-[70%] h-[30vh] w-[70vw] -translate-x-1/2 bg-[#123a8f] opacity-25" />

        <div className="pf-head pointer-events-none absolute left-[7vw] top-[12vh] z-20">
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">07 — Performance</p>
          <h2 className="display text-[clamp(34px,4.6vw,64px)]">Built to<br />disappear.</h2>
          <p className="mt-3 max-w-[34ch] text-[clamp(13px,1.2vw,16px)] text-[var(--text-dim)]">
            At pace, you stop feeling the shoe. There is only the road, and less of it every second.
          </p>
        </div>

        {/* speed lines */}
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="pf-line absolute block h-px will-change-transform"
            style={{
              top: `${18 + i * 8}%`,
              left: 0,
              width: `${30 + (i % 4) * 14}vw`,
              background: "linear-gradient(to right, transparent, rgba(94,162,255,0.8), transparent)",
              opacity: 0,
            }}
          />
        ))}

        {/* shoe + ghost trail, side profile facing right */}
        <div className="pf-shoe-group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] will-change-transform">
          {TRAIL.map((_, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={i}
              src="img/hero.webp"
              alt=""
              aria-hidden
              className="pf-ghost img-blend absolute left-0 top-0 w-[min(56vw,520px)] -scale-x-100 blur-[2px] will-change-transform"
              style={{ opacity: 0 }}
            />
          ))}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="img/hero.webp" alt="NOVA X1 at speed" className="img-blend relative w-[min(56vw,520px)] -scale-x-100" />
          {/* particle exhaust */}
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="pf-spark absolute block rounded-full bg-[#5ea2ff]"
              style={{
                left: "8%",
                top: `${40 + (i % 5) * 8}%`,
                width: 3 + (i % 3) * 2,
                height: 3 + (i % 3) * 2,
                opacity: 0,
                boxShadow: "0 0 8px rgba(94,162,255,0.9)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
