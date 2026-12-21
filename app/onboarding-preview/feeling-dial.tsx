"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FeelingStrands } from "./feeling-strands";

const start = -160;
const sweep = 320;
const max = 10;
const center = 120;
const radius = 90;
const values = Array.from({ length: max + 1 }, (_, value) => value);
const arrowOffsets: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };

function point(angle: number, distance = radius) {
  const radians = angle * Math.PI / 180;
  return [center + distance * Math.sin(radians), center - distance * Math.cos(radians)];
}

const arc = `M ${point(start).join(" ")} A ${radius} ${radius} 0 1 1 ${point(start + sweep).join(" ")}`;

type DialPointer = PointerEvent<SVGPathElement | SVGCircleElement>;
function angleAt(event: DialPointer) {
  const bounds = event.currentTarget.ownerSVGElement!.getBoundingClientRect();
  return Math.atan2(event.clientX - bounds.left - bounds.width / 2,
    bounds.top + bounds.height / 2 - event.clientY) * 180 / Math.PI;
}

function positionAt(angle: number) {
  return Math.max(0, Math.min(max, (angle - start) * max / sweep));
}

export function FeelingDial({ value, onChange, active = true, appearance = "braid" }: {
  value: number | null;
  onChange: (value: number) => void;
  active?: boolean;
  appearance?: "braid" | "quiet-orbit";
}) {
  const id = useId();
  const [dragPosition, setDragPosition] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const drag = useRef<{ id: number; angle: number; unwrapped: number } | null>(null);
  const [settling, setSettling] = useState<number | null>(null);
  const [visible, setVisible] = useState(true);
  const frame = useRef(0);
  useEffect(() => {
    const visibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    visibility();
    return () => { cancelAnimationFrame(frame.current); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  const orbit = appearance === "quiet-orbit";
  const position = dragPosition ?? settling ?? value;
  const displayed = position === null ? "–" : Math.round(position);
  function settle(from: number, to: number) {
    cancelAnimationFrame(frame.current);
    if (!orbit || matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(from-to)<.001) { setSettling(null); return; }
    let began: number | undefined;
    setSettling(from);
    function step(now: number) {
      began ??= now;
      const elapsed = Math.min(1, (now-began)/600);
      setSettling(from+(to-from)*(1-Math.pow(1-elapsed,4)));
      if(elapsed<1) frame.current=requestAnimationFrame(step); else setSettling(null);
    }
    frame.current=requestAnimationFrame(step);
  }
  function choose(number: number) { settle(position ?? number, number); onChange(number); }

  function begin(event: DialPointer) {
    if (event.button !== 0 || drag.current) return;
    event.stopPropagation();
    setInteracted(true);
    cancelAnimationFrame(frame.current);
    setSettling(null);
    const angle = angleAt(event);
    drag.current = { id: event.pointerId, angle, unwrapped: angle };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragPosition(positionAt(angle));
  }

  function move(event: DialPointer) {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    event.stopPropagation();
    const angle = angleAt(event);
    active.unwrapped += (angle - active.angle + 540) % 360 - 180;
    active.angle = angle;
    const position = positionAt(active.unwrapped);
    setDragPosition(position);
    return position;
  }

  function release(event: DialPointer) {
    const position = move(event);
    if (position === undefined) return;
    drag.current = null;
    setDragPosition(null);
    settle(position, Math.round(position));
    onChange(Math.round(position));
  }

  function cancel(event: DialPointer) {
    if (event.pointerId !== drag.current?.id) return;
    drag.current = null;
    setDragPosition(null);
  }

  return (
    <div className={`onboarding-feeling${orbit ? " quiet-orbit" : ""}`} data-resting={active && visible && dragPosition === null && settling === null}>
      <div className="onboarding-feeling-control" role="radiogroup" aria-label="How do you feel right now?"
        aria-describedby={`${id}-scale`} data-dragging={dragPosition !== null} data-position={position ?? ""} data-settling={settling !== null}>
        {values.map((number) => (
          <input key={number} type="radio" name={id} aria-label={`${number} out of 10`} checked={value === number}
            onChange={() => choose(number)} onKeyDown={(event) => {
              const offset = arrowOffsets[event.key];
              if (offset === undefined && event.key !== "Home" && event.key !== "End") return;
              event.preventDefault();
              event.stopPropagation();
              const next = event.key === "Home" ? 0 : event.key === "End" ? max :
                Math.max(0, Math.min(max, number + (offset ?? 0)));
              event.currentTarget.parentElement?.querySelectorAll("input")[next]?.focus();
              choose(next);
            }} />
        ))}
        {!orbit && <FeelingStrands progress={position === null ? null : position / max}
          cue={active && value === null && !interacted} />}
        <svg viewBox="0 0 240 240" aria-hidden="true">
          {orbit ? <>
            <circle className="quiet-orbit-ring" cx={center} cy={center} r={radius} style={{
              "--orbit-low": .78+(position ?? 0)*.012,
              "--orbit-high": .9+(position ?? 0)*.01,
              "--orbit-still": .84+(position ?? 0)*.011,
              "--orbit-glow-blur": `${4+(position ?? 0)*.4}px`,
              "--orbit-glow-alpha": .35+(position ?? 0)*.035,
            } as CSSProperties} />
            {position !== null && <circle className="quiet-orbit-bead" cx={point(start+position*sweep/max)[0]} cy={point(start+position*sweep/max)[1]} r={5+position*.3} />}
            <circle className="onboarding-feeling-hit" cx={center} cy={center} r={radius} fill="none" onPointerDown={begin} onPointerMove={move} onPointerUp={release} onPointerCancel={cancel} onLostPointerCapture={cancel} />
          </> : <>
          <path className="onboarding-feeling-track" d={arc} />
          {position !== null && (
            <path className="onboarding-feeling-fill" d={arc} pathLength={max}
              strokeDasharray={`${position} ${max}`} />
          )}
          <path className="onboarding-feeling-hit" d={arc} onPointerDown={begin} onPointerMove={move}
            onPointerUp={release} onPointerCancel={cancel} onLostPointerCapture={cancel} />
          </>}
        </svg>
        <span className="onboarding-feeling-value" aria-hidden="true">{displayed}</span>
      </div>
      <p className="onboarding-helper" id={`${id}-scale`}>0 feels worst. 10 feels best.</p>
    </div>
  );
}
