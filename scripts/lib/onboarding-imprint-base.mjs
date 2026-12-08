import { createHash, timingSafeEqual } from "node:crypto";
import { deserialize, serialize } from "node:v8";

const digestLength = 32;
const digest = bytes => createHash("sha256").update(bytes).digest();

export function encodeImprintBase(base) {
  const { surface, strands, ...metadata } = base;
  const coordinates = new Float64Array(strands.length * (base.steps + 1) * 3);
  let offset = 0;
  const strandMetadata = strands.map(({ route, ...strand }) => {
    for (const point of route) {
      coordinates.set(point, offset);
      offset += 3;
    }
    return strand;
  });
  const payload = serialize({ ...metadata, surface: { id: surface.id }, strands: strandMetadata, coordinates });
  return Buffer.concat([digest(payload), payload]);
}

export function decodeImprintBase(bytes, course, steps) {
  const payload = bytes.subarray(digestLength);
  if (bytes.length <= digestLength || !timingSafeEqual(bytes.subarray(0, digestLength), digest(payload))) {
    throw new Error("The prepared Imprint base is damaged.");
  }
  const base = deserialize(payload);
  if (JSON.stringify(base.recipe) !== JSON.stringify(course) || base.steps !== steps ||
      !(base.coordinates instanceof Float64Array) ||
      base.coordinates.length !== base.strands.length * (steps + 1) * 3) {
    throw new Error("The prepared Imprint base does not match the course and sampling level.");
  }
  return base;
}
