export const duration: number;
export type ImprintAsset = {
  steps: number;
  strands: number;
  routes: string;
  baked: string;
  depthMin: number;
  depthRange: number;
  bone?: string;
  timings?: {
    geometryMs: number;
    lightingMs: number;
    fallbackMs?: number;
    attempts?: {
      steps: number;
      baseMs: number;
      shapeMs: number;
      checksMs: number;
      loopChecksMs: number;
      openingsMs: number;
      strandSamplesMs: number;
    }[];
  };
};
export function prepareRenderer(canvas: HTMLCanvasElement, asset: ImprintAsset): { frame(seconds: number): void };
