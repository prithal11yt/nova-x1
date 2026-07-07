"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* natural band layout inside the 1168×880 exploded render */
const IMG_H = 880;
const SHOE_BOTTOM = 324; // compressed state tucks every band up to here
const BANDS = [
  { name: "upper", top: 60, height: 264, label: "Knit Upper", labelY: 22 },
  { name: "plate", top: 324, height: 116, label: "Carbon Plate", labelY: 41 },
  { name: "foam1", top: 440, height: 81, label: "Foam Midsole", labelY: 54 },
  { name: "foam2", top: 521, height: 76, label: null, labelY: 0 },
  { name: "air", top: 597, height: 94, label: "Air Cushion", labelY: 72 },
  { name: "outsole", top: 691, height: 119, label: "Outsole", labelY: 85 },
];

/**
 * Section 3 — exploded view, pure GSAP: the six physical layers of the
 * render are separate strips; they start tucked behind the shoe and
 * stagger down into the true exploded layout as the user scrolls.
 */
export default function Exploded() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const strips = gsap.utils.toArray<HTMLElement>(".xp-strip");

      // compressed offset: distance from a band's natural top up to the shoe
      const tuck = (el: HTMLElement) => {
        const top = Number(el.dataset.top);
        const h = stage.current?.offsetHeight ?? 1;
        return (-(top - SHOE_BOTTOM) / IMG_H) * h;
      };

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
        // whole stage eases in over the rotation handoff
        .fromTo(stage.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.12, ease: "none" }, 0)
        // layers travel from tucked → natural, staggered top to bottom
        .from(strips.slice(1), {
          y: (i, el) => tuck(el as HTMLElement),
          opacity: 0,
          ease: "power2.inOut",
          stagger: 0.09,
          duration: 0.6,
        }, 0.1)
        // slight breathing room: shoe strip drifts up as the stack opens
        .from(strips[0], { y: () => (40 / IMG_H) * (stage.current?.offsetHeight ?? 1), ease: "power2.inOut", duration: 0.6 }, 0.1)
        // section header
        .fromTo(".xp-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.15, ease: "power3.out" }, 0.12)
        // labels + connector ticks draw in once layers settle
        .fromTo(".xp-label",
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, stagger: 0.05, duration: 0.2, ease: "power3.out" },
          0.72
        )
        .fromTo(".xp-tick",
          { scaleX: 0 },
          { scaleX: 1, stagger: 0.05, duration: 0.18, ease: "power2.out", transformOrigin: "right center" },
          0.72
        );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[350vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="xp-head pointer-events-none absolute left-[7vw] top-[12vh] z-20">
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">03 — Anatomy</p>
          <h2 className="display text-[clamp(34px,4.6vw,64px)]">Six layers.<br />Zero excess.</h2>
        </div>

        {/* exploded stage keeps the render's aspect so bands line up exactly */}
        <div
          ref={stage}
          className="relative h-[min(86vh,80vw*0.7533)] aspect-[1168/880]"
        >
          {BANDS.map((b, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={b.name}
              src={`img/layers/${b.name}.webp`}
              alt={b.label ?? b.name}
              data-top={b.top}
              className="xp-strip strip-blend absolute left-0 w-full will-change-transform"
              style={{
                top: `${(b.top / IMG_H) * 100}%`,
                height: `${(b.height / IMG_H) * 100}%`,
                zIndex: 10 - i,
              }}
            />
          ))}

          {/* layer labels, right-hand side */}
          {BANDS.filter((b) => b.label).map((b) => (
            <div
              key={b.label}
              className="xp-label absolute left-[72%] z-20 flex items-center gap-3 whitespace-nowrap"
              style={{ top: `${b.labelY}%` }}
            >
              <span className="xp-tick block h-px w-[7vw] max-w-[90px] bg-gradient-to-r from-transparent to-[#5ea2ff]" />
              <span className="text-[clamp(11px,1.1vw,15px)] uppercase tracking-[0.22em] text-[var(--text)]">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
