"use client";

import { useEffect, useRef, useState } from "react";
import "./study.css";

export function FastImprintStudy() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [first, setFirst] = useState<number | null>(null);
  const [fps, setFps] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [variation, setVariation] = useState(0);
  const [progress, setProgress] = useState(0);
  const reportedFirst = useRef(false);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) { setFailed(true); return; }
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, start = 0, count = 0, sampled = 0, firstDrawn = false;
    function draw(now: number) {
      if (!element || !ctx) return;
      start ||= now;
      const t = motion.matches ? 0 : (now - start) / 1000;
      const w = element.width, h = element.height;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.scale(1 + Math.sin(t * .32) * .015, 1 - Math.sin(t * .32) * .012);
      const shape = new Path2D();
      if (variation === 1) {
        shape.moveTo(-16,-210); shape.bezierCurveTo(62,-230,136,-180,99,-105); shape.bezierCurveTo(67,-41,151,-30,122,35); shape.bezierCurveTo(93,89,80,92,100,150); shape.bezierCurveTo(111,205,37,226,-20,199); shape.bezierCurveTo(-90,168,-121,124,-93,67); shape.bezierCurveTo(-66,14,-143,-10,-116,-75); shape.bezierCurveTo(-96,-132,-87,-191,-16,-210); shape.closePath();
      } else if (variation === 2) {
        shape.moveTo(2,-210); shape.bezierCurveTo(92,-209,133,-155,86,-99); shape.bezierCurveTo(44,-51,143,-31,132,28); shape.bezierCurveTo(120,91,47,79,63,142); shape.bezierCurveTo(82,220,-25,222,-72,174); shape.bezierCurveTo(-132,113,-80,78,-113,25); shape.bezierCurveTo(-157,-46,-65,-64,-91,-124); shape.bezierCurveTo(-110,-174,-65,-212,2,-210); shape.closePath();
      } else {
      shape.moveTo(8, -207); shape.bezierCurveTo(106, -222, 152, -140, 109, -75);
      shape.bezierCurveTo(79, -28, 161, -3, 116, 58); shape.bezierCurveTo(88, 100, 132, 157, 55, 197);
      shape.bezierCurveTo(-20, 235, -116, 182, -101, 114); shape.bezierCurveTo(-87, 62, -157, 39, -117, -20);
      shape.bezierCurveTo(-84, -70, -132, -127, -77, -176); shape.bezierCurveTo(-52, -199, -23, -207, 8, -207); shape.closePath();
      }
      const fill = ctx.createLinearGradient(-130, -160, 140, 160);
      fill.addColorStop(0, "#f1efe8"); fill.addColorStop(.27, variation === 1 ? "#b9b0a2" : "#8b8881"); fill.addColorStop(.47, variation === 2 ? "#4a403b" : "#393832"); fill.addColorStop(.68, "#c3bdb1"); fill.addColorStop(1, "#34322d");
      ctx.fillStyle = fill; ctx.fill(shape); ctx.clip(shape);
      const light = ctx.createRadialGradient(-65 + Math.sin(t * .22) * 12, -135, 3, 0, -35, 210);
      light.addColorStop(0, "rgba(255,255,245,.52)"); light.addColorStop(1, "rgba(25,24,19,0)");
      ctx.fillStyle = light; ctx.fillRect(-180, -240, 360, 480);
      ctx.globalAlpha = .075;
      for (let i = 0; i < 1400; i++) { const x = ((i * 73) % 337) - 168, y = ((i * 137) % 457) - 228; ctx.fillStyle = i % 3 ? "#191813" : "#f1efe8"; ctx.fillRect(x, y, 1, 1); }
      if (variation === 1) { ctx.globalAlpha = .12; ctx.strokeStyle = "#f1efe8"; ctx.lineWidth = 1; for (let i = -240; i < 240; i += 7) { ctx.beginPath(); ctx.moveTo(-175,i); ctx.bezierCurveTo(-55,i-25,45,i+25,175,i-8); ctx.stroke(); } }
      if (variation === 2) { ctx.globalAlpha = .14; const glow = ctx.createRadialGradient(65,85,0,65,85,130); glow.addColorStop(0,"#e36b37"); glow.addColorStop(1,"transparent"); ctx.fillStyle = glow; ctx.fillRect(-180,-240,360,480); }
      if (progress > 0) {
        ctx.globalAlpha = 1;
        const areas = progress === 1 ? [[-45, -105]] : [[-45, -105], [65, 10], [-40, 132]];
        for (const [x, y] of areas) {
          const color = ctx.createRadialGradient(x, y, 2, x, y, 68);
          color.addColorStop(0, "rgba(227,107,55,.76)");
          color.addColorStop(.45, "rgba(227,107,55,.38)");
          color.addColorStop(1, "rgba(227,107,55,0)");
          ctx.fillStyle = color; ctx.fillRect(x - 68, y - 68, 136, 136);
        }
      }
      ctx.restore();
      if (!firstDrawn && !reportedFirst.current) { firstDrawn = true; reportedFirst.current = true; requestAnimationFrame(() => setFirst(Math.round(performance.now()))); }
      if (!motion.matches) {
        count++; if (!sampled) sampled = now;
        if (now - sampled >= 3000) { setFps(Math.round(count * 1000 / (now - sampled))); count = 0; sampled = now; }
        frame = requestAnimationFrame(draw);
      }
    }
    const change = () => { cancelAnimationFrame(frame); start = 0; count = 0; sampled = 0; setFps(null); frame = requestAnimationFrame(draw); };
    motion.addEventListener("change", change); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); motion.removeEventListener("change", change); };
  }, [variation, progress]);
  return <main className="fast-study"><h1>Imprint speed study</h1><p>Three synthetic forms · no personal data</p>
    <div className="fast-study-choices" role="group" aria-label="Choose a variation">{["Soft stone", "Fine lines", "Warm glow"].map((name,index)=><button key={name} type="button" aria-pressed={variation === index} onClick={()=>{setFps(null);setVariation(index);}}>{name}</button>)}</div>
    <p className="fast-study-label">Sample activity</p>
    <div className="fast-study-choices" role="group" aria-label="Choose a sample activity state">{["Before activity", "One area", "Several areas"].map((name,index)=><button key={name} type="button" aria-pressed={progress === index} onClick={()=>{setFps(null);setProgress(index);}}>{name}</button>)}</div>
    <p className="fast-study-note">Fictional examples; the areas are not yet assigned to tools.</p>
    <div className="fast-study-art">{failed ? <div className="fast-study-fallback" role="img" aria-label="Still Imprint shape" /> : <canvas ref={canvas} width={360} height={480} role="img" aria-label="A softly moving textured Imprint" />}</div>
    <div className="fast-study-metrics"><p>First painted frame: {first === null ? "Measuring…" : `${first} ms from page navigation`}</p><p>Animation: {fps === null ? "Measuring, or reduced motion enabled" : `${fps} frames per second`}</p><p>Artwork is a study, not your saved Imprint.</p></div>
  </main>;
}
