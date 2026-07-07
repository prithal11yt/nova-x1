"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrameSequence } from "@/lib/useFrameSequence";

gsap.registerPlugin(ScrollTrigger);

const SPECS: Array<[string, string, string]> = [
  ["187 g", "featherweight", "left-[8vw] top-[24vh]"],
  ["38 mm", "stack height", "right-[8vw] top-[28vh]"],
  ["8 mm", "heel-toe drop", "left-[10vw] bottom-[22vh]"],
  ["Full carbon", "propulsion plate", "right-[9vw] bottom-[26vh]"],
];

/**
 * Section 8 — studio showcase: the rotation frames scrub through the
 * remaining arc under brighter "studio" lighting while spec callouts
 * stagger in around the shoe.
 */
export default function Showcase() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("rotate");

  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current || 0.55);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const frame = { p: 0.55 }; // continue the turn where section 2 left off
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      })
        .fromTo(".sc-stage", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0)
        .to(frame, {
          p: 1,
          ease: "none",
          duration: 0.9,
          onUpdate: () => draw(canvasRef.current, frame.p),
        }, 0.05)
        // studio lights up
        .fromTo(".sc-stagelight", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, 0.1)
        // specs stagger in around the product
        .fromTo(".sc-spec", { opacity: 0, y: 34, filter: "blur(6px)" }, {
          opacity: 1, y: 0, filter: "blur(0px)",
          stagger: 0.06, duration: 0.16, ease: "power3.out",
        }, 0.3)
        .fromTo(".sc-head", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.16);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="sc-stage relative h-full w-full">
          {/* studio key light */}
          <div
            className="sc-stagelight pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 50% 42%, rgba(120,170,255,0.14), transparent 70%), radial-gradient(ellipse 40% 12% at 50% 78%, rgba(94,162,255,0.18), transparent 70%)",
            }}
          />
          <canvas ref={canvasRef} className="img-blend absolute inset-0 h-full w-full" />

          <div className="sc-head pointer-events-none absolute left-1/2 top-[10vh] -translate-x-1/2 text-center">
            <p className="mb-2 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">08 — In the round</p>
            <h2 className="display text-[clamp(30px,4vw,56px)]">Every angle, earned.</h2>
          </div>

          {SPECS.map(([v, k, pos]) => (
            <div key={k} className={`sc-spec absolute ${pos} text-center`}>
              <div className="display text-[clamp(24px,3vw,44px)]">{v}</div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[var(--text-dim)]">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
