"use client";

import { useEffect, useState } from "react";
import { CIRCLE_DAY_START_HOUR } from "../circle-os-model.js";

export function HomeGreeting({ name }: { name: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const refresh = () => setNow(new Date());
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  const date = now && new Date(now);
  if (date && now!.getHours() < CIRCLE_DAY_START_HOUR) date.setDate(date.getDate() - 1);
  const hour = now?.getHours();
  const greeting = hour === undefined ? "Hello" : hour < CIRCLE_DAY_START_HOUR ? "Good evening"
    : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return <span className="os-home-greeting">
    <span className="os-home-date">{date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) || "\u00a0"}</span>
    <span>{greeting}{name.trim() ? `, ${name.trim()}` : ""}.</span>
  </span>;
}
