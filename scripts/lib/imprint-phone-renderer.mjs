// Draw the checked strand routes into a small depth buffer. Keep this pass
// independent of image encoding so it can be timed in a browser worker later.
export function renderPhoneStrands(strands, { width, height, supersampling, palette }) {
  const columns = width * supersampling;
  const rows = height * supersampling;
  const scale = columns / 1024;
  const pixels = new Uint8Array(columns * rows * 3);
  const depth = new Float32Array(columns * rows).fill(-Infinity);
  const owners = new Int16Array(depth.length).fill(-1);
  for (let pixel = 0; pixel < depth.length; pixel++) pixels.set(palette.background, pixel * 3);

  for (const [owner, strand] of strands.entries()) {
    const radius = strand.width * scale / 2;
    const route = strand.route.map((point) => point.map((coordinate) => coordinate * scale));
    for (let index = 1; index < route.length; index++) {
      const [ax, ay, az] = route[index - 1];
      const [bx, by, bz] = route[index];
      const dx = bx - ax;
      const dy = by - ay;
      const lengthSquared = dx * dx + dy * dy;
      if (!lengthSquared) continue;
      const length = Math.sqrt(lengthSquared);
      const tangentLight = .52 + .48 * Math.abs((dx * .58 + dy * .65) / length);
      const left = Math.max(0, Math.floor(Math.min(ax, bx) - radius));
      const right = Math.min(columns - 1, Math.floor(Math.max(ax, bx) + radius));
      const top = Math.max(0, Math.floor(Math.min(ay, by) - radius));
      const bottom = Math.min(rows - 1, Math.floor(Math.max(ay, by) + radius));
      for (let y = top; y <= bottom; y++) for (let x = left; x <= right; x++) {
        const px = x + .5 - ax;
        const py = y + .5 - ay;
        const fraction = Math.max(0, Math.min(1, (px * dx + py * dy) / lengthSquared));
        const distance = Math.hypot(px - dx * fraction, py - dy * fraction);
        if (distance > radius) continue;
        const face = Math.sqrt(1 - (distance / radius) ** 2);
        const z = az + (bz - az) * fraction + radius * face;
        const pixel = y * columns + x;
        if (z <= depth[pixel]) continue;
        depth[pixel] = z;
        owners[pixel] = owner;
        const light = (.12 + .6 * face * tangentLight) * strand.reflectance;
        for (let channel = 0; channel < 3; channel++) {
          pixels[pixel * 3 + channel] = Math.round(palette.background[channel] +
            (palette.fibre[channel] - palette.background[channel]) * light);
        }
      }
    }
  }
  const seen = new Set(owners);
  seen.delete(-1);
  return { pixels, columns, rows, represented: seen.size };
}
