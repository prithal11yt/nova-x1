"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 61) % 100}%`,
  top: `${(i * 37 + 11) % 100}%`,
  size: 2 + ((i * 13) % 4),
  delay: (i % 8) * 0.4,
}));

/** Section 1 — hero: split-char title reveal, floating shoe, particles. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── entrance timeline (plays once on load) ──
      gsap.set(".hero-char", { yPercent: 110, opacity: 0 });
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .to(".hero-char", { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.045 }, 0.2)
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.9 }, "-=0.6")
        .from(".hero-shoe", { scale: 0.82, opacity: 0, duration: 1.4, ease: "power3.out" }, 0.1)
        .from(".hero-cue", { opacity: 0, duration: 0.8 }, "-=0.3");

      // ── idle float: shoe bobs and tilts forever ──
      gsap.to(".hero-shoe", {
        y: -18,
        rotate: -2.5,
        duration: 3.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // ── particles drift ──
      gsap.utils.toArray<HTMLElement>(".hero-particle").forEach((p, i) => {
        gsap.to(p, {
          y: -40 - (i % 5) * 18,
          x: (i % 2 ? 1 : -1) * (10 + (i % 4) * 8),
          opacity: 0.1,
          duration: 5 + (i % 5),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: PARTICLES[i].delay,
        });
      });

      // ── scroll-out: title parts, shoe scales toward the rotation stage ──
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        })
        .to(".hero-title", { yPercent: -60, opacity: 0, ease: "none" }, 0)
        .to(".hero-sub", { yPercent: -140, opacity: 0, ease: "none" }, 0)
        .to(".hero-shoe", { scale: 1.14, yPercent: 8, ease: "none" }, 0)
        .to(".hero-cue", { opacity: 0 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[130vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        {/* ambient gradient */}
        <div className="glow-blob left-1/2 top-2/3 h-[46vh] w-[60vw] -translate-x-1/2 bg-[#1b4fd8] opacity-25" />

        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="hero-particle absolute rounded-full bg-[#5ea2ff]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, opacity: 0.35 }}
          />
        ))}

        <h1
          className="hero-title display relative z-10 text-center text-[clamp(60px,11.5vw,164px)]"
          aria-label="NOVA X1"
        >
          {"NOVA X1".split("").map((c, i) => (
            <span key={i} className="hero-char inline-block will-change-transform">
              {c === " " ? " " : c}
            </span>
          ))}
        </h1>
        <p className="hero-sub relative z-10 mt-4 text-[clamp(15px,1.6vw,22px)] tracking-[0.28em] text-[var(--text-dim)] uppercase">
          The Future of Running.
        </p>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="img/hero.webp"
          alt="NOVA X1 running shoe"
          className="hero-shoe img-blend pointer-events-none relative z-0 -mt-[3vh] w-[min(64vw,580px)] will-change-transform"
        />

        <div className="hero-cue absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[var(--text-dim)]">
          scroll
          <span className="block h-9 w-px animate-pulse bg-gradient-to-b from-[#5ea2ff] to-transparent" />
        </div>
      </div>
    </section>
  );
}
