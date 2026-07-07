"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* spotlight targets inside the 1168×880 exploded render, in % */
const TECH = [
  {
    id: "plate",
    title: "Carbon Plate",
    copy: "Increased Energy Return",
    detail: "A full-length aerospace-grade plate stores impact and snaps it back into stride.",
    x: 50, y: 43,
  },
  {
    id: "air",
    title: "Visible Air",
    copy: "Maximum Cushion",
    detail: "A pressurised chamber tuned to 25 psi absorbs three times its volume in impact.",
    x: 50, y: 73,
  },
  {
    id: "foam",
    title: "Reactive Foam",
    copy: "Ultra Lightweight",
    detail: "Nitrogen-infused foam at 87 g — the lightest midsole compound we have ever made.",
    x: 51, y: 57,
  },
];

/**
 * Section 4 — technology deep-dive: one pinned viewport, the exploded
 * render stays put while a spotlight, connector line and copy step
 * through each component. Everything else dims.
 */
export default function Technology() {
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
        defaults: { ease: "power2.inOut" },
      });

      tl.fromTo(".tech-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0);

      TECH.forEach((t, i) => {
        const at = 0.14 + i * 0.28; // each component owns ~28% of the scrub
        // spotlight glides to the component; dim layer shapes around it
        tl.to(".tech-spot", {
          left: `${t.x}%`, top: `${t.y}%`, opacity: 1, duration: 0.12,
        }, at)
          // connector line draws from the copy block to the component
          .fromTo(`.tech-line-${t.id}`,
            { strokeDashoffset: 320 },
            { strokeDashoffset: 0, duration: 0.1 },
            at + 0.03
          )
          // copy block in
          .fromTo(`.tech-copy-${t.id}`,
            { opacity: 0, y: 46 },
            { opacity: 1, y: 0, duration: 0.1, ease: "power3.out" },
            at + 0.04
          );
        if (i < TECH.length - 1) {
          // copy + line out before the next step
          tl.to(`.tech-copy-${t.id}`, { opacity: 0, y: -30, duration: 0.08 }, at + 0.2)
            .to(`.tech-line-${t.id}`, { opacity: 0, duration: 0.06 }, at + 0.2);
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="tech-stage relative h-[min(86vh,80vw*0.7533)] aspect-[1168/880]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="img/exploded.webp" alt="NOVA X1 exploded technology view" className="img-blend absolute inset-0 h-full w-full object-contain brightness-[0.55]" />

          {/* roaming spotlight — brightens whatever it hovers */}
          <div
            className="tech-spot pointer-events-none absolute h-[46%] w-[52%] -translate-x-1/2 -translate-y-1/2 opacity-0"
            style={{
              left: "50%",
              top: "45%",
              background: "radial-gradient(closest-side, rgba(94,162,255,0.28), transparent 70%)",
              mixBlendMode: "screen",
              filter: "blur(2px)",
            }}
          />

          {/* connector lines */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1168 880" preserveAspectRatio="none">
            {TECH.map((t) => (
              <path
                key={t.id}
                className={`tech-line tech-line-${t.id}`}
                d={`M 150 ${t.y * 8.8 - 120} L 320 ${t.y * 8.8 - 120} L ${t.x * 11.68 - 160} ${t.y * 8.8}`}
                strokeDasharray="320"
                strokeDashoffset="320"
              />
            ))}
          </svg>

          {/* copy blocks, left side */}
          {TECH.map((t) => (
            <div
              key={t.id}
              className={`tech-copy-${t.id} absolute left-[2%] w-[min(34ch,30vw)] opacity-0`}
              style={{ top: `${t.y - 22}%` }}
            >
              <p className="mb-2 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">04 — Technology</p>
              <h3 className="display text-[clamp(26px,3.4vw,52px)]">{t.title}</h3>
              <p className="mt-2 text-[clamp(14px,1.4vw,19px)] font-medium text-[#5ea2ff]">{t.copy}</p>
              <p className="mt-3 text-[clamp(12px,1.1vw,15px)] leading-relaxed text-[var(--text-dim)]">{t.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
