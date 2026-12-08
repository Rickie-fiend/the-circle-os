import { rasterDepth } from "./imprint-network-geometry.mjs";
import { inspectOnboardingCrossings } from "./onboarding-imprint-crossings.mjs";

// The archived Sori checker keeps its original repair diagnostics. The preview
// needs the same gates while using the smaller spatial index for intersections.
export function inspectOnboardingLoopGeometry(geometry, { sampleStrand, retryRoughTurns = false }) {
  const { strands, surface } = geometry;
  const { peakTurn, ...routes } = inspectRoutes(geometry, sampleStrand);
  const smoothTurns = peakTurn < Math.PI / 6 && routes.minStep > 1e-6;
  // The lower-resolution attempt is discarded when this gate fails.
  if (retryRoughTurns && !smoothTurns) return null;
  const width = 256, height = 384;
  const depth = rasterDepth(surface, width, height, .25);
  const mask = Uint8Array.from(depth, value => Number.isFinite(value) ? 1 : 0);
  const { components, holes, materialArea, mirroredIoU } = inspectMask(mask, width, height);
  const crossings = inspectOnboardingCrossings(geometry);
  const majorHoles = holes.filter(size => size >= 63);
  const majorComponents = components.filter(size => size >= 16);
  const inspection = {
    strands: strands.length,
    ends: strands.reduce((total, strand) => total + strand.ends.length, 0),
    ...routes,
    majorHoles: majorHoles.length,
    holeAreasSourcePixels: majorHoles.map(size => size * 16),
    minorHoles: holes.length - majorHoles.length,
    connectedComponents: majorComponents.length,
    materialArea,
    mirroredIoU,
    ...crossings,
  };
  const gates = {
    closed: routes.closureFailures === 0 && routes.maxSeamPosition < 1e-7,
    tangentContinuous: routes.maxSeamTangent < 1e-4,
    curvatureContinuous: routes.maxSeamCurvature < .01,
    finite: routes.nonfinite === 0,
    insideFrame: routes.outside === 0,
    smoothTurns,
    connected: majorComponents.length === 1,
    openingLimit: majorHoles.length <= 3,
    asymmetric: mirroredIoU < .92,
    depthSeparation: crossings.nearCrossings === 0,
  };
  return { inspection, gates, mask };
}

function inspectMask(mask, width, height) {
  const visited = new Uint8Array(mask.length);
  const queue = new Int32Array(mask.length);
  const components = [], holes = [];
  let area = 0, mirroredIntersection = 0, mirroredUnion = 0;
  for (let start = 0; start < mask.length; start++) {
    const material = mask[start];
    const row = Math.floor(start / width);
    const mirrored = mask[row * width + width - 1 - (start % width)];
    if (material) area++;
    if (material && mirrored) mirroredIntersection++;
    if (material || mirrored) mirroredUnion++;
    if (visited[start]) continue;
    let head = 0, tail = 1, touchesEdge = false;
    queue[0] = start;
    visited[start] = 1;
    while (head < tail) {
      const pixel = queue[head++];
      const x = pixel % width, y = Math.floor(pixel / width);
      if (!x || !y || x === width - 1 || y === height - 1) touchesEdge = true;
      for (const next of [x ? pixel - 1 : -1, x < width - 1 ? pixel + 1 : -1,
        y ? pixel - width : -1, y < height - 1 ? pixel + width : -1]) {
        if (next < 0 || visited[next] || mask[next] !== material) continue;
        visited[next] = 1;
        queue[tail++] = next;
      }
    }
    if (material) components.push(tail);
    else if (!touchesEdge) holes.push(tail);
  }
  return { components, holes, materialArea: area * 16, mirroredIoU: mirroredIntersection / (mirroredUnion || 1) };
}

function inspectRoutes(geometry, sampleStrand) {
  const { steps, strands } = geometry;
  let nonfinite = 0, closureFailures = 0, smallestCosine = 1, minStep = Infinity, outside = 0;
  let maxSeamPosition = 0, maxSeamTangent = 0, maxSeamCurvature = 0;
  const distance = (a, b) => Math.hypot(...a.map((value, axis) => value - b[axis]));
  const derivative = (time, strand, order) => {
    const h = 1e-4;
    const before = sampleStrand(geometry, strand, time - h);
    const point = sampleStrand(geometry, strand, time);
    const after = sampleStrand(geometry, strand, time + h);
    return before.map((value, axis) => order === 1
      ? (after[axis] - value) / (2 * h)
      : (after[axis] - 2 * point[axis] + value) / (h * h));
  };
  for (const strand of strands) {
    const { route } = strand;
    if (!strand.closed || strand.ends.length || distance(route[0], route.at(-1)) > 1e-7) closureFailures++;
    maxSeamPosition = Math.max(maxSeamPosition, distance(sampleStrand(geometry, strand, 0), sampleStrand(geometry, strand, 1)));
    const seamStrand = strands[Math.round(strand.u * strands.length)];
    maxSeamTangent = Math.max(maxSeamTangent, distance(derivative(0, seamStrand, 1), derivative(1, seamStrand, 1)));
    maxSeamCurvature = Math.max(maxSeamCurvature, distance(derivative(0, seamStrand, 2), derivative(1, seamStrand, 2)));
    for (let j = 0; j < steps; j++) {
      const point = route[j], before = route[(j - 1 + steps) % steps], after = route[j + 1];
      if (point.some(value => !Number.isFinite(value))) nonfinite++;
      if (point[0] < 24 || point[0] > 1000 || point[1] < 24 || point[1] > 1512) outside++;
      const ax = point[0] - before[0], ay = point[1] - before[1], az = point[2] - before[2];
      const bx = after[0] - point[0], by = after[1] - point[1], bz = after[2] - point[2];
      const la = Math.hypot(ax, ay, az), lb = Math.hypot(bx, by, bz);
      minStep = Math.min(minStep, la, lb);
      const cosine = (ax * bx + ay * by + az * bz) / (la * lb || 1);
      smallestCosine = Math.min(smallestCosine, cosine);
    }
  }
  const peakTurn = Math.acos(Math.max(-1, smallestCosine));
  return { closureFailures, maxSeamPosition, maxSeamTangent, maxSeamCurvature,
    peakTurn, peakTurnDegrees: peakTurn * 180 / Math.PI, minStep, nonfinite, outside };
}
