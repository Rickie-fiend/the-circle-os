"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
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

function angleAt(event: PointerEvent<SVGPathElement>) {
  const bounds = event.currentTarget.ownerSVGElement!.getBoundingClientRect();
  return Math.atan2(event.clientX - bounds.left - bounds.width / 2,
    bounds.top + bounds.height / 2 - event.clientY) * 180 / Math.PI;
}

function positionAt(angle: number) {
  return Math.max(0, Math.min(max, (angle - start) * max / sweep));
}

export function FeelingDial({ value, onChange, active = true }: {
  value: number | null;
  onChange: (value: number) => void;
  active?: boolean;
}) {
  const id = useId();
  const [dragPosition, setDragPosition] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const drag = useRef<{ id: number; angle: number; unwrapped: number } | null>(null);
  const position = dragPosition ?? value;
  const displayed = position === null ? "–" : Math.round(position);

  function begin(event: PointerEvent<SVGPathElement>) {
    if (event.button !== 0 || drag.current) return;
    event.stopPropagation();
    setInteracted(true);
    const angle = angleAt(event);
    drag.current = { id: event.pointerId, angle, unwrapped: angle };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragPosition(positionAt(angle));
  }

  function move(event: PointerEvent<SVGPathElement>) {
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

  function release(event: PointerEvent<SVGPathElement>) {
    const position = move(event);
    if (position === undefined) return;
    drag.current = null;
    setDragPosition(null);
    onChange(Math.round(position));
  }

  function cancel(event: PointerEvent<SVGPathElement>) {
    if (event.pointerId !== drag.current?.id) return;
    drag.current = null;
    setDragPosition(null);
  }

  return (
    <div className="onboarding-feeling">
      <div className="onboarding-feeling-control" role="radiogroup" aria-label="How do you feel right now?"
        aria-describedby={`${id}-scale`} data-dragging={dragPosition !== null}>
        {values.map((number) => (
          <input key={number} type="radio" name={id} aria-label={`${number} out of 10`} checked={value === number}
            onChange={() => onChange(number)} onKeyDown={(event) => {
              const offset = arrowOffsets[event.key];
              if (offset === undefined && event.key !== "Home" && event.key !== "End") return;
              event.preventDefault();
              event.stopPropagation();
              const next = event.key === "Home" ? 0 : event.key === "End" ? max :
                Math.max(0, Math.min(max, number + (offset ?? 0)));
              event.currentTarget.parentElement?.querySelectorAll("input")[next]?.focus();
              onChange(next);
            }} />
        ))}
        <FeelingStrands progress={position === null ? null : position / max}
          cue={active && value === null && !interacted} />
        <svg viewBox="0 0 240 240" aria-hidden="true">
          <path className="onboarding-feeling-track" d={arc} />
          {position !== null && (
            <path className="onboarding-feeling-fill" d={arc} pathLength={max}
              strokeDasharray={`${position} ${max}`} />
          )}
          <path className="onboarding-feeling-hit" d={arc} onPointerDown={begin} onPointerMove={move}
            onPointerUp={release} onPointerCancel={cancel} onLostPointerCapture={cancel} />
        </svg>
        <span className="onboarding-feeling-value" aria-hidden="true">{displayed}</span>
      </div>
      <p className="onboarding-helper" id={`${id}-scale`}>0 feels worst. 10 feels best.</p>
    </div>
  );
}
