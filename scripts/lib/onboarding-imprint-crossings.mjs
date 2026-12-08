// The preview only needs crossing counts and clearance, not the repair records
// retained by the archived Sori inspector.
export function inspectOnboardingCrossings({ strands, steps }, onCrossing) {
  const bins = new Map();
  const visited = new Int32Array(strands.length * steps);
  const cellSize = 2.5;
  const localDistance = steps * .06;
  let projectedCrossings = 0, nearCrossings = 0, minCrossingDepth = Infinity;

  for (const [strandIndex, strand] of strands.entries()) {
    for (let j = 0; j < steps; j++) {
      const id = strandIndex * steps + j + 1;
      const a = strand.route[j], b = strand.route[j + 1];
      const left = Math.min(a[0], b[0]), right = Math.max(a[0], b[0]);
      const top = Math.min(a[1], b[1]), bottom = Math.max(a[1], b[1]);
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const segment = { id, j, a, b, left, right, top, bottom, dx, dy, width: strand.width };
      for (let y = Math.floor(top / cellSize); y <= Math.floor(bottom / cellSize); y++) {
        for (let x = Math.floor(left / cellSize); x <= Math.floor(right / cellSize); x++) {
          const key = y * 1024 + x;
          let bin = bins.get(key);
          if (!bin) bins.set(key, bin = []);
          for (const other of bin) {
            const distance = Math.abs(j - other.j);
            if (distance < localDistance || steps - distance < localDistance ||
                right < other.left || left > other.right || bottom < other.top || top > other.bottom) continue;
            if (visited[other.id - 1] === id) continue;
            visited[other.id - 1] = id;
            const den = dx * other.dy - dy * other.dx;
            if (Math.abs(den) < 1e-9) continue;
            const xGap = other.a[0] - a[0], yGap = other.a[1] - a[1];
            const u = (xGap * other.dy - yGap * other.dx) / den;
            const v = (xGap * dy - yGap * dx) / den;
            if (u <= 1e-5 || u >= .99999 || v <= 1e-5 || v >= .99999) continue;
            projectedCrossings++;
            const difference = a[2] + u * (b[2] - a[2]) - other.a[2] - v * (other.b[2] - other.a[2]);
            const gap = Math.abs(difference);
            const clearance = (strand.width + other.width) / 2 + .15;
            minCrossingDepth = Math.min(minCrossingDepth, gap);
            if (gap < clearance) nearCrossings++;
            if (onCrossing) {
              const peer = Math.floor((other.id - 1) / steps);
              if (peer !== strandIndex) onCrossing(difference > 0 ? strandIndex : peer,
                difference > 0 ? peer : strandIndex, gap - clearance);
            }
          }
          bin.push(segment);
        }
      }
    }
  }
  return { projectedCrossings, nearCrossings, minCrossingDepth: Number.isFinite(minCrossingDepth) ? minCrossingDepth : null };
}

export function evenStrandDepth(geometry) {
  const { strands, surface, deformation, finalFit } = geometry;
  const count = strands.length;
  const slack = new Float64Array(count * count).fill(Infinity);
  inspectOnboardingCrossings(geometry, (front, back, room) => {
    const index = front * count + back;
    slack[index] = Math.min(slack[index], Math.max(0, room - .02));
  });
  const depth = strands.map(strand => strand.depthOffset * deformation.depth * finalFit.scale);
  const shifts = new Float64Array(count);
  for (let pass = 0; pass < 12; pass++) for (let i = 0; i < count; i++) {
    const index = pass % 2 ? count - 1 - i : i;
    const left = (index + count - 1) % count, right = (index + 1) % count;
    const target = (depth[left] + shifts[left] + depth[right] + shifts[right]) / 2 - depth[index];
    let low = -24, high = 24;
    for (let peer = 0; peer < count; peer++) {
      low = Math.max(low, shifts[peer] - slack[index * count + peer]);
      high = Math.min(high, shifts[peer] + slack[peer * count + index]);
    }
    shifts[index] = Math.max(low, Math.min(high, target));
  }
  const shifted = ([x, y, z], index) => [x, y, z + shifts[index]];
  const result = {
    ...geometry,
    strands: strands.map((strand, index) => ({ ...strand, route: strand.route.map(point => shifted(point, index)) })),
    surface: { ...surface, vertices: surface.vertices.map((point, index) => shifted(point, index % count)) },
  };
  // Any uncertain crossing retains the validated source geometry.
  return inspectOnboardingCrossings(result).nearCrossings === 0 ? result : geometry;
}
