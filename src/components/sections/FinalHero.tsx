"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Section 9 — closing statement + glowing CTA. */
export default function FinalHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".fh-char", { yPercent: 120, opacity: 0 });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 65%",
            end: "top 10%",
            scrub: 0.6,
          },
        })
        .to(".fh-char", { yPercent: 0, opacity: 1, stagger: 0.02, ease: "power3.out", duration: 0.5 }, 0)
        .fromTo(".fh-name", { opacity: 0, letterSpacing: "0.6em" }, { opacity: 1, letterSpacing: "0.32em", duration: 0.5, ease: "power2.out" }, 0.25)
        .fromTo(".fh-cta", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 0.45)
        .fromTo(".fh-glow", { opacity: 0 }, { opacity: 0.35, duration: 0.5 }, 0.2);
    }, root);
    return () => ctx.revert();
  }, []);

  const line = "Built for Tomorrow.";

  return (
    <section ref={root} className="relative flex min-h-[110vh] flex-col items-center justify-center overflow-hidden pb-[14vh]">
      <div className="fh-glow glow-blob left-1/2 top-1/2 h-[50vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 bg-[#1b4fd8] opacity-0" />

      <h2 className="display relative z-10 max-w-[10ch] text-center text-[clamp(52px,9vw,150px)]" aria-label={line}>
        {line.split(" ").map((word, wi) => (
          <span key={wi} className="inline-block overflow-hidden align-top">
            {word.split("").map((c, i) => (
              <span key={i} className="fh-char inline-block will-change-transform">{c}</span>
            ))}
            {wi < 2 ? <span className="inline-block">&nbsp;</span> : null}
          </span>
        ))}
      </h2>

      <p className="fh-name relative z-10 mt-6 text-[clamp(14px,1.6vw,20px)] uppercase tracking-[0.32em] text-[#5ea2ff]">
        NOVA X1
      </p>

      <a
        href="#"
        className="fh-cta cta-glow relative z-10 mt-12 rounded-full border border-[#2f7bff]/60 bg-[#0a0f1e] px-12 py-4 text-[13px] font-medium uppercase tracking-[0.22em] text-[#cfe2ff] transition-colors hover:bg-[#12203f]"
      >
        Experience NOVA X1
      </a>

      <p className="absolute bottom-8 text-[11px] uppercase tracking-[0.3em] text-[var(--text-dim)]/60">
        NOVA — a concept, animated entirely with GSAP
      </p>
    </section>
  );
}
