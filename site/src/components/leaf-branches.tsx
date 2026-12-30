"use client";

import { useEffect, useRef } from "react";
import { LEAF_STEPS, plant, type Leaf, type Segment } from "@/lib/plant";
import { cn } from "@/lib/utils";

const STEP_MS = 170;
const HOLD_MS = 14000; // the grown plant stays, then fades and another one grows
const FADE_MS = 2500;
const STEM_COLOR = "#7d8c85";

/** `stem={false}` hides the main stem above the edge, for boxes that already have a border. */
export function LeafBranches({ className, stem = true }: { className?: string; stem?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let grown: ReturnType<typeof plant>;
    let first = 0; // the segments from here on are still growing
    let clock = 0; // stops while the canvas is off screen
    let stepAt = 0;
    let doneAt = 0;
    let frame = 0;
    let last = 0;
    let width = 0;

    function drawSegment({ x, y, toX, toY, feeds }: Segment, part = 1) {
      ctx.lineWidth = Math.min(3, 0.4 + 0.42 * (1 + feeds) ** 0.42);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (toX - x) * part, y + (toY - y) * part);
      ctx.stroke();
    }

    function drawLeaf({ x, y, angle, length, width: ratio, bend, hue, born }: Leaf, now: number) {
      const age = Math.min(1, Math.max(0, (now - born) / LEAF_STEPS));
      if (!age) return;
      const size = length * age * age * (3 - 2 * age); // slow, fast, slow
      const wide = size * ratio;
      const tip = size * bend;
      const stalk = size * 0.14;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(stalk, 0);
      ctx.stroke();
      const color = ctx.createLinearGradient(0, 0, length, 0);
      color.addColorStop(0, `hsl(${hue - 8} 42% 46%)`);
      color.addColorStop(1, `hsl(${hue + 14} 48% 60%)`);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(stalk, 0);
      ctx.bezierCurveTo(size * 0.32, -wide * 1.25, size * 0.7, -wide * 0.8 + tip * 0.5, size, tip);
      ctx.bezierCurveTo(size * 0.7, wide * 0.8 + tip * 0.5, size * 0.32, wide * 1.25, stalk, 0);
      ctx.fill();
      ctx.restore();
    }

    /** Stems get thicker as leaves are added, so the whole plant is painted again at each step. */
    function drawAll() {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      const end = grown.done ? grown.segments.length : first;
      for (let i = 0; i < end; i++) drawSegment(grown.segments[i]);
      for (const leaf of grown.leaves) drawLeaf(leaf, grown.now);
    }

    function drawGrowing(part: number) {
      for (let i = first; i < grown.segments.length; i++) drawSegment(grown.segments[i], part);
      for (const leaf of grown.leaves) if (grown.now - leaf.born <= LEAF_STEPS) drawLeaf(leaf, grown.now + part);
    }

    function start() {
      const { clientWidth, clientHeight } = canvas;
      width = clientWidth;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = clientWidth * ratio;
      canvas.height = clientHeight * ratio;
      canvas.style.opacity = "1";
      ctx.scale(ratio, ratio);
      ctx.lineCap = "round";
      ctx.strokeStyle = STEM_COLOR;
      grown = plant(clientWidth, clientHeight, stem);
      doneAt = 0;
      stepAt = clock;
      // Never open on an empty page: the first part is already there
      for (let i = 0; i < (still ? 3000 : 60) && !grown.done; i++) first = grown.step();
      drawAll();
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      clock += Math.min(now - last, 100);
      last = now;
      if (doneAt) {
        if (clock > doneAt + HOLD_MS) canvas.style.opacity = "0";
        if (clock > doneAt + HOLD_MS + FADE_MS) start();
        return;
      }
      if (clock - stepAt >= STEP_MS) {
        stepAt = clock;
        first = grown.step();
        if (grown.done) doneAt = clock;
        drawAll();
      }
      drawGrowing((clock - stepAt) / STEP_MS);
    }

    start();
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(canvas);
    const resized = new ResizeObserver(() => { if (canvas.clientWidth !== width) start(); });
    resized.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
    };
  }, [stem]);

  return (
    <div className={cn("pointer-events-none", className)} aria-hidden>
      <div className="size-full opacity-45">
        <canvas ref={canvasRef} className="size-full transition-opacity duration-[2500ms]" />
      </div>
    </div>
  );
}
