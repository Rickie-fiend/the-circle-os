"use client";

import { useEffect, useRef } from "react";

const steps = 224;
const size = 280;
const duration = 6500;
const bands = ["BBGBBGB", "GBBBGBB", "BGBGBBB"];
const charcoal = [64, 62, 53], grey = [153, 150, 141], bone = [241, 239, 232];
const orange = [227, 107, 55], brightOrange = [255, 174, 105];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
function smooth(value: number) {
  const unit = clamp(value);
  return unit * unit * (3 - 2 * unit);
}

const mix = (a: number, b: number, weight: number) => a + (b - a) * weight;
function color(from: number[], to: number[], weight: number, alpha: number) {
  return `rgba(${from.map((channel, index) => Math.round(mix(channel, to[index], weight))).join(",")},${alpha})`;
}

const fold = (value: number, center: number, width: number) => Math.exp(-(((value - center) / width) ** 2));
const silhouette = (t: number) => 105 + 1.8 * fold(t, 0.60, 0.17) - 1.5 * fold(t, 0.34, 0.12);
const braidWidth = (t: number) => 8.3 + 0.8 * fold(t, 0.16, 0.12) - 1.0 * fold(t, 0.34, 0.09)
  + 1.0 * fold(t, 0.62, 0.12) - 0.8 * fold(t, 0.84, 0.095);

function strandPoint(t: number, phase: number, cadence: number, offset: number) {
  const twist = phase + 4.55 * Math.PI * t + 0.54 * Math.sin(5.4 * Math.PI * t)
    + 0.22 * Math.sin(t * cadence + offset);
  const angle = (-160 + 320 * t) * Math.PI / 180;
  const radius = silhouette(t) + braidWidth(t) * Math.cos(twist);
  return { x: size / 2 + radius * Math.sin(angle), y: size / 2 - radius * Math.cos(angle), depth: Math.sin(twist) };
}

function createBraid() {
  return Array.from({ length: steps }, (_, index) => {
    const t = (index + 0.5) / steps;
    const angle = (-160 + 320 * t) * Math.PI / 180;
    const upperLeft = 0.48 + 0.52 * (0.5 + 0.5 * Math.cos(angle + 0.75));
    const endLight = smooth((t - 0.52) / 0.45);
    const segments = [...bands.join("")].flatMap((strand, i) => {
      const group = Math.floor(i / 7), lane = i % 7;
      const phase = group * Math.PI * 2 / 3 + (lane - 3) * 0.194;
      const cadence = 8.4 + ((i * 7) % 11) * 0.46;
      const offset = ((i * 5) % 13) * 0.32;
      const head = 0.003 + 0.032 * (0.5 + 0.5 * Math.sin(i * 1.86 + 0.5));
      const tail = 0.997 - 0.032 * (0.5 + 0.5 * Math.sin(i * 1.39 + 2.4));
      if (t < head || t > tail) return [];
      const a = strandPoint(Math.max(head, index / steps), phase, cadence, offset);
      const b = strandPoint(Math.min(tail, (index + 1) / steps), phase, cadence, offset);
      const depth = (a.depth + b.depth) / 2;
      const taper = smooth(Math.min(t - head, tail - t) / 0.028);
      const light = 0.17 + 0.83 * smooth((depth + 0.72) / 1.54) * upperLeft;
      const neutral = (strand === "B" ? bone : grey).map((channel, component) => mix(charcoal[component] * 0.66, channel, light));
      const copper = orange.map((channel, component) =>
        mix(channel, brightOrange[component], endLight) * mix(0.44 + 0.56 * light, 0.72 + 0.28 * light, endLight));
      const alpha = taper * (0.69 + 0.29 * light);
      return [{
        a, b, depth, neutral, copper, alpha, bone: strand === "B", strand: i,
        unlit: color(neutral, neutral, 0, alpha),
        width: (0.83 + 0.23 * light + 0.04 * (lane % 3)) * (0.45 + 0.55 * taper),
        glow: endLight * taper * light,
      }];
    });
    return { t, endLight, segments: segments.sort((a, b) => a.depth - b.depth) };
  });
}

let braid: ReturnType<typeof createBraid> | undefined;

function paint(context: CanvasRenderingContext2D, progress: number | null, elapsed?: number) {
  const streaks = elapsed === undefined ? null : bands.flatMap((band, group) =>
    [...band].map((_, lane) => {
      const delay = 300 + group * 88 + lane * 30;
      const travel = 4400 + group * 165 + (lane % 3) * 105;
      return (elapsed - delay) / travel * 1.18 - 0.09;
    }));
  context.setTransform(2, 0, 0, 2, 0, 0);
  context.clearRect(0, 0, size, size);
  context.lineCap = "round";
  for (const { t, endLight, segments } of braid ??= createBraid()) {
    const lit = progress !== null && t <= progress ? smooth((progress - t) / 0.013 + 0.18) : 0;
    for (const segment of segments) {
      const distance = streaks ? streaks[segment.strand] - t : Infinity;
      const cue = 0.95 * smooth(1 - Math.abs(distance) / (distance > 0 ? 0.082 : 0.028));
      const amount = segment.bone ? Math.max(cue, lit) * (0.80 + 0.20 * t) : 0;
      context.beginPath();
      context.moveTo(segment.a.x, segment.a.y);
      context.lineTo(segment.b.x, segment.b.y);
      const glow = amount * segment.glow;
      if (glow > 0.015) {
        context.lineWidth = segment.width + 1.35;
        context.strokeStyle = color(orange, brightOrange, endLight, 0.13 * glow);
        context.stroke();
      }
      context.lineWidth = segment.width;
      context.strokeStyle = amount ? color(segment.neutral, segment.copper, amount, segment.alpha) : segment.unlit;
      context.stroke();
    }
  }
}

export function FeelingStrands({ progress, cue }: { progress: number | null; cue: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (context) paint(context, progress);
  }, [progress]);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!context || !cue || motion.matches) return;
    const started = performance.now();
    let frame: number;

    function render(now: number) {
      if (!context) return;
      const elapsed = now - started;
      if (elapsed >= duration || motion.matches) {
        paint(context, null);
        return;
      }
      paint(context, null, elapsed);
      frame = requestAnimationFrame(render);
    }

    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [cue]);

  return <canvas className="onboarding-feeling-strands" ref={canvas} width={size * 2} height={size * 2} aria-hidden="true" />;
}
