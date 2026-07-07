"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrameSequence } from "@/lib/useFrameSequence";

gsap.registerPlugin(ScrollTrigger);

/** Section 2 — pinned 360° rotation, scrubbed through the frame sequence. */
export default function Rotation() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, draw, lastProgress } = useFrameSequence("rotate");

  // repaint current frame once decoding is ready / on resize
  useEffect(() => {
    if (ready) draw(canvasRef.current, lastProgress.current);
    const onResize = () => draw(canvasRef.current, lastProgress.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── master scrub: frame index follows scroll through 300vh ──
      const frame = { p: 0 };
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      })
        .to(frame, {
          p: 0.55, // slightly over half a turn during this chapter
          ease: "none",
          onUpdate: () => draw(canvasRef.current, frame.p),
          duration: 1,
        }, 0)
        // canvas hands off from the hero image
        .fromTo(".rot-canvas", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, 0)
        // "Designed for Speed" — chars slide in mid-rotation, out at the end
        .fromTo(
          ".rot-char",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.012, duration: 0.18, ease: "power3.out" },
          0.3
        )
        .to(".rot-text", { opacity: 0, yPercent: -40, duration: 0.15, ease: "power2.in" }, 0.85);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const label = "Designed for Speed";

  return (
    <section ref={root} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="glow-blob left-1/2 top-1/2 h-[40vh] w-[50vw] -translate-x-1/2 -translate-y-1/3 bg-[#123a8f] opacity-30" />
        <canvas ref={canvasRef} className="rot-canvas img-blend absolute inset-0 h-full w-full" />
        <div className="rot-text pointer-events-none absolute left-[7vw] top-[16vh] z-10 md:top-[20vh]">
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-[#5ea2ff]">02 — Motion</p>
          <h2 className="display overflow-hidden text-[clamp(38px,6vw,84px)]">
            {label.split("").map((c, i) => (
              <span key={i} className="rot-char inline-block will-change-transform">
                {c === " " ? " " : c}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
