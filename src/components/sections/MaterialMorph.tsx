"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 5 — material morph: wireframe → knit macro → finished shoe,
 * revealed with expanding circular clip-paths so each stage grows out
 * of the previous one instead of a generic crossfade.
 */
export default function MaterialMorph() {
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
        // stage 1: the blueprint materialises with a slow pulse
        .fromTo(".mm-wire", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out" }, 0)
        .fromTo(".mm-cap-1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.08, ease: "power3.out" }, 0.06)
        // stage 2: knit macro grows through a circle wipe
        .to(".mm-cap-1", { opacity: 0, y: -24, duration: 0.06 }, 0.3)
        .fromTo(".mm-knit", { clipPath: "circle(0% at 50% 55%)" }, { clipPath: "circle(75% at 50% 55%)", duration: 0.2, ease: "power2.inOut" }, 0.32)
        .fromTo(".mm-cap-2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.08, ease: "power3.out" }, 0.42)
        // stage 3: the finished product bursts through the fabric
        .to(".mm-cap-2", { opacity: 0, y: -24, duration: 0.06 }, 0.62)
        .fromTo(".mm-final", { clipPath: "circle(0% at 50% 55%)" }, { clipPath: "circle(75% at 50% 55%)", duration: 0.2, ease: "power2.inOut" }, 0.64)
        .fromTo(".mm-cap-3", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.08, ease: "power3.out" }, 0.76)
        // gentle scale settle on the finished shoe
        .fromTo(".mm-final-img", { scale: 1.08 }, { scale: 1, duration: 0.3, ease: "power2.out" }, 0.64);
    }, root);
    return () => ctx.revert();
  }, []);

  const caption = (n: string, title: string, sub: string, cls: string) => (
    <div className={`${cls} pointer-events-none absolute left-[7vw] top-[14vh] z-20 opacity-0`}>
      <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">{n} — Material</p>
      <h2 className="display text-[clamp(34px,4.6vw,64px)]">{title}</h2>
      <p className="mt-3 max-w-[36ch] text-[clamp(13px,1.2vw,16px)] text-[var(--text-dim)]">{sub}</p>
    </div>
  );

  return (
    <section ref={root} className="relative h-[350vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* stage 1 — wireframe blueprint */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="img/wireframe.webp" alt="NOVA X1 digital wireframe" className="mm-wire img-blend absolute h-[80vh] w-full object-contain" />
        {/* stage 2 — knit macro, revealed by circle wipe */}
        <div className="mm-knit absolute inset-0" style={{ clipPath: "circle(0% at 50% 55%)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="img/knit-macro.webp" alt="Engineered knit macro" className="h-full w-full object-cover" />
        </div>
        {/* stage 3 — finished shoe */}
        <div className="mm-final absolute inset-0 flex items-center justify-center bg-[#050505]" style={{ clipPath: "circle(0% at 50% 55%)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="img/hero.webp" alt="NOVA X1 finished" className="mm-final-img img-blend h-[80vh] w-full object-contain" />
        </div>

        {caption("05", "Born digital.", "Every curve simulated across two hundred thousand gait cycles before a single thread exists.", "mm-cap-1")}
        {caption("05", "Woven, not cut.", "One continuous engineered yarn — zero waste, zero seams, total lockdown.", "mm-cap-2")}
        {caption("05", "Finished. Flawless.", "From blueprint to blackout — the NOVA X1 upper in its final form.", "mm-cap-3")}
      </div>
    </section>
  );
}
