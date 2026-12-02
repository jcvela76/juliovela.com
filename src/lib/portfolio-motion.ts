// Approved prototype, ported without a new animation dependency. Indices run bottom to top.
export const slabSettings = { yaw: 29, elevation: 15, gap: 16, duration: 480, stagger: 140 } as const;
export const slabMaterials = [
  { top: "#DB6E7B", front: "#CE6371", side: "#BD5866" },
  { top: "#E8A1A9", front: "#DA929D", side: "#C8828D" },
  { top: "#F2CCD1", front: "#E5BBC2", side: "#D5AAB2" },
] as const;
export const glassMaterial = {
  frontAlpha: 0.54, sideAlpha: 0.62, edgeAlpha: 0.72,
  stops: [
    { offset: "0%", white: true, alpha: 0.66 },
    { offset: "28%", white: false, alpha: 0.58 },
    { offset: "64%", white: false, alpha: 0.40 },
    { offset: "100%", white: false, alpha: 0.70 },
  ],
} as const;
export const exitWindows = [[0.70, 0.96], [0.38, 0.64], [0.06, 0.32]] as const;
export const entranceDuration = slabSettings.duration + (slabMaterials.length - 1) * slabSettings.stagger;
export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 3);

export function entranceProgress(elapsed: number) {
  return slabMaterials.map((_, i) => clamp((elapsed - i * slabSettings.stagger) / slabSettings.duration));
}

export function exitProgress(progress: number) {
  return exitWindows.map(([start, end]) => clamp((progress - start) / (end - start)));
}

type Point3 = [number, number, number];
const a = slabSettings.yaw * Math.PI / 180;
const e = slabSettings.elevation * Math.PI / 180;
function project([x, y, z]: Point3) {
  return [300 + 2.6 * (x * Math.cos(a) + z * Math.sin(a)),
    330 + 2.6 * ((x * Math.sin(a) - z * Math.cos(a)) * Math.sin(e) - y * Math.cos(e))];
}

export const slabs = slabMaterials.map((material, i) => {
  const y = (i - 1) * (15 + slabSettings.gap), lo = y - 7.5, hi = y + 7.5;
  const faces = [
    { name: "front", fill: material.front, vertices: [[-50, lo, -50], [50, lo, -50], [50, hi, -50], [-50, hi, -50]] },
    { name: "side", fill: material.side, vertices: [[50, lo, -50], [50, lo, 50], [50, hi, 50], [50, hi, -50]] },
    { name: "top", fill: material.top, vertices: [[-50, hi, -50], [50, hi, -50], [50, hi, 50], [-50, hi, 50]] },
  ].map(face => ({ ...face, points: face.vertices.map(point => project(point as Point3)) }));
  const points = faces.flatMap(face => face.points);
  const maxY = Math.max(...points.map(point => point[1]));
  return { faces, travel: maxY + 24, maxY, minY: Math.min(...points.map(point => point[1])) };
});

export function entranceOffsets(elapsed: number) {
  return entranceProgress(elapsed).map((progress, i) => -slabs[i].travel * (1 - easeOut(progress)));
}

export function scrollOffsets(progress: number) {
  return exitProgress(progress).map((value, i) => -slabs[i].travel * value);
}
