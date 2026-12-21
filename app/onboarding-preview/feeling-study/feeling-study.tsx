"use client";

import { useState } from "react";
import { FeelingDial } from "../feeling-dial";

export function FeelingStudy({appearance = "quiet-orbit"}:{appearance?: "braid" | "quiet-orbit"}) {
  const [value, setValue] = useState<number | null>(null);
  return <main className="circle-os feeling-dial-study">
    <h1>How do you feel right now?</h1>
    <FeelingDial value={value} onChange={setValue} appearance={appearance} />
  </main>;
}
