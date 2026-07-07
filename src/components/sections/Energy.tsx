"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 6 — energy return: a glowing pulse travels heel → toe along the
 * sole while the shoe compresses and rebounds. Pulse is an SVG stroke
 * animated via dashoffset; squash is a scaleY tween with origin at the sole.
 */
export default function Energy() {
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
        .fromTo(".en-stage", { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0)
        .fromTo(".en-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1, ease: "power3.out" }, 0.05)
        // heel strike: compress...
        .to(".en-shoe", { scaleY: 0.955, scaleX: 1.012, y: 10, duration: 0.16, ease: "power2.in", transformOrigin: "50% 92%" }, 0.16)
        // ...pulse fires heel → toe...
        .fromTo(".en-pulse", { strokeDashoffset: 760, opacity: 1 }, { strokeDashoffset: -180, duration: 0.34, ease: "power1.inOut" }, 0.28)
        // ...heel glow hands over to toe glow as the pulse travels
        .fromTo(".en-glow-heel", { opacity: 0 }, { opacity: 0.9, duration: 0.1 }, 0.24)
        .to(".en-glow-heel", { opacity: 0, duration: 0.12 }, 0.42)
        .fromTo(".en-glow-toe", { opacity: 0 }, { opacity: 0.9, duration: 0.1 }, 0.48)
        .to(".en-glow-toe", { opacity: 0, duration: 0.14 }, 0.62)
        // ...rebound with overshoot
        .to(".en-shoe", { scaleY: 1.02, scaleX: 0.995, y: -16, duration: 0.18, ease: "back.out(2.5)" }, 0.44)
        .to(".en-shoe", { scaleY: 1, scaleX: 1, y: 0, duration: 0.16, ease: "power2.out" }, 0.62)
        // stat line
        .fromTo(".en-stat", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.1, ease: "power3.out", stagger: 0.02 }, 0.66);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="en-stage relative flex h-full w-full items-center justify-center">
          <div className="en-head pointer-events-none absolute left-[7vw] top-[12vh] z-20">
            <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">06 — Energy</p>
            <h2 className="display text-[clamp(34px,4.6vw,64px)]">Strike. Store.<br />Return.</h2>
          </div>

          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="img/hero.webp" alt="NOVA X1 energy return" className="en-shoe img-blend w-[min(74vw,720px)] will-change-transform" />

            {/* energy pulse along the midsole */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1168 880" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="pulseGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#2f7bff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#7db4ff" />
                  <stop offset="1" stopColor="#2f7bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                className="en-pulse"
                d="M 330 565 C 430 615, 640 620, 780 595 S 890 545, 885 520"
                fill="none"
                stroke="url(#pulseGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="180 580"
                strokeDashoffset="760"
                style={{ filter: "drop-shadow(0 0 12px rgba(94,162,255,0.9))" }}
              />
            </svg>

            {/* impact glows */}
            <div className="en-glow-heel glow-blob left-[22%] top-[62%] h-[22%] w-[24%] bg-[#2f7bff] opacity-0" />
            <div className="en-glow-toe glow-blob left-[62%] top-[58%] h-[22%] w-[24%] bg-[#5ea2ff] opacity-0" />
          </div>

          <div className="absolute bottom-[10vh] left-1/2 flex -translate-x-1/2 gap-[6vw] text-center">
            {[["87%", "energy returned"], ["-12%", "ground contact"], ["3.1×", "impact absorbed"]].map(([v, k]) => (
              <div key={k} className="en-stat">
                <div className="display text-[clamp(26px,3.4vw,48px)] text-[#5ea2ff]">{v}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[var(--text-dim)]">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
