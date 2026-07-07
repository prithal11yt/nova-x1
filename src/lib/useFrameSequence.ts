"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Loads a WebP frame sequence (public/frames/<name>/) and exposes a
 * draw(canvas, progress) scrubber.
 *
 * Memory strategy: compressed blobs stay resident (a few MB), decoded
 * ImageBitmaps live only in a sliding window around the playhead so
 * scrubbing stays 60fps without holding hundreds of MB of pixels.
 */
export function useFrameSequence(name: string) {
  const blobs = useRef<(Blob | null)[]>([]);
  const bitmaps = useRef<Map<number, ImageBitmap>>(new Map());
  const decoding = useRef<Set<number>>(new Set());
  const countRef = useRef(0);
  const lastProgress = useRef(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const m = await fetch(`frames/${name}/manifest.json`).then((r) => r.json());
      if (!alive) return;
      countRef.current = m.count;
      blobs.current = new Array(m.count).fill(null);
      const url = (i: number) =>
        m.pattern.replace("%03d", String(i + 1).padStart(3, "0"));

      // fetch all compressed frames (small), decode only frame 0 up front
      await Promise.all(
        Array.from({ length: m.count }, async (_, i) => {
          try {
            const b = await fetch(url(i)).then((r) => r.blob());
            if (alive) blobs.current[i] = b;
          } catch {
            /* refetched implicitly on next visit */
          }
        })
      );
      if (!alive) return;
      if (blobs.current[0]) {
        const bmp = await createImageBitmap(blobs.current[0]);
        if (!alive) return void bmp.close();
        bitmaps.current.set(0, bmp);
      }
      setReady(true);
    })();
    return () => {
      alive = false;
      bitmaps.current.forEach((b) => b.close());
      bitmaps.current.clear();
    };
  }, [name]);

  function decode(i: number) {
    if (
      bitmaps.current.has(i) ||
      decoding.current.has(i) ||
      !blobs.current[i]
    )
      return;
    decoding.current.add(i);
    createImageBitmap(blobs.current[i]!)
      .then((bmp) => bitmaps.current.set(i, bmp))
      .catch(() => {})
      .finally(() => decoding.current.delete(i));
  }

  /** decode ahead of the playhead, evict far-away bitmaps */
  function manageWindow(center: number) {
    const AHEAD = 16;
    const KEEP = 32;
    for (let d = 0; d <= AHEAD; d++) {
      const a = center + d;
      const b = center - d;
      if (a < countRef.current) decode(a);
      if (b >= 0) decode(b);
    }
    if (bitmaps.current.size > KEEP * 2) {
      for (const [idx, bmp] of bitmaps.current) {
        if (Math.abs(idx - center) > KEEP) {
          bmp.close();
          bitmaps.current.delete(idx);
        }
      }
    }
  }

  function nearestDecoded(i: number): ImageBitmap | null {
    if (bitmaps.current.has(i)) return bitmaps.current.get(i)!;
    for (let d = 1; d < countRef.current; d++) {
      if (bitmaps.current.has(i - d)) return bitmaps.current.get(i - d)!;
      if (bitmaps.current.has(i + d)) return bitmaps.current.get(i + d)!;
    }
    return null;
  }

  /** progress ∈ [0,1] → draw the matching frame, contain-fit, on the canvas */
  function draw(canvas: HTMLCanvasElement | null, progress: number) {
    if (!canvas || countRef.current === 0) return;
    lastProgress.current = progress;
    const i = Math.round(
      Math.min(1, Math.max(0, progress)) * (countRef.current - 1)
    );
    manageWindow(i);
    const bmp = nearestDecoded(i);
    if (!bmp) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(canvas.clientWidth * dpr);
    const ch = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    const s = Math.min(cw / bmp.width, ch / bmp.height);
    const w = bmp.width * s;
    const h = bmp.height * s;
    ctx.drawImage(bmp, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  return { ready, draw, lastProgress };
}
