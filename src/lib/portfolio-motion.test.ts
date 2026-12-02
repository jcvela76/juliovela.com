import { describe, expect, it } from "vitest";
import { entranceDuration, entranceOffsets, entranceProgress, exitProgress, glassMaterial, slabMaterials, slabs, slabSettings, scrollOffsets } from "./portfolio-motion";
import { isPortfolioPreviewAllowed } from "./portfolio-preview";

describe("approved portfolio illustration", () => {
  it("preserves the chosen camera, separation and material tint", () => {
    expect(slabSettings).toEqual({ yaw: 29, elevation: 15, gap: 16, duration: 480, stagger: 140 });
    expect(slabMaterials.map(material => material.top)).toEqual(["#DB6E7B", "#E8A1A9", "#F2CCD1"]);
    expect(glassMaterial.frontAlpha).toBe(0.54);
    expect(glassMaterial.sideAlpha).toBe(0.62);
    expect(glassMaterial.stops.map(stop => stop.alpha)).toEqual([0.66, 0.58, 0.4, 0.7]);
  });
  it("keeps three broad square slabs and the exact approved projection", () => {
    expect(slabs).toHaveLength(3);
    for (const slab of slabs) {
      expect(slab.faces.map(face => face.name)).toEqual(["front", "side", "top"]);
      const top = slab.faces[2].vertices;
      expect(Math.max(...top.map(p => p[0])) - Math.min(...top.map(p => p[0]))).toBe(100);
      expect(Math.max(...top.map(p => p[2])) - Math.min(...top.map(p => p[2]))).toBe(100);
      expect(slab.maxY).toBeLessThan(620);
      expect(slab.minY).toBeGreaterThan(0);
      expect(slab.maxY - slab.travel).toBe(-24);
    }
    expect(slabs[0].faces[0].points[0][0]).toBeCloseTo(123.27418744);
    expect(slabs[0].faces[0].points[0][1]).toBeCloseTo(439.80491089);
  });
  it("overlaps the ordered entrances without waiting for a layer to settle", () => {
    expect(entranceDuration).toBe(760);
    expect(entranceProgress(140)).toEqual([140 / 480, 0, 0]);
    expect(entranceProgress(280)).toEqual([280 / 480, 140 / 480, 0]);
    expect(entranceProgress(350).every(p => p > 0 && p < 1)).toBe(true);
    expect(entranceProgress(480)).toEqual([1, 340 / 480, 200 / 480]);
    expect(entranceProgress(620)).toEqual([1, 1, 340 / 480]);
    expect(entranceProgress(760)).toEqual([1, 1, 1]);
    for (let elapsed = 0; elapsed <= 900; elapsed += 10) {
      const [bottom, middle, top] = entranceProgress(elapsed);
      expect(bottom).toBeGreaterThanOrEqual(middle);
      expect(middle).toBeGreaterThanOrEqual(top);
    }
  });
  it("uses cubic ease-out and keeps waiting layers fully outside the frame", () => {
    expect(entranceOffsets(0)).toEqual(slabs.map(slab => -slab.travel));
    expect(entranceOffsets(240)[0]).toBeCloseTo(-slabs[0].travel * 0.125);
    expect(entranceOffsets(139)[1]).toBe(-slabs[1].travel);
    expect(entranceOffsets(279)[2]).toBe(-slabs[2].travel);
    expect(entranceOffsets(entranceDuration).every(value => value === 0)).toBe(true);
  });
  it("scrubs top, middle, bottom in separate reversible windows", () => {
    expect(exitProgress(0.32)).toEqual([0, 0, 1]);
    expect(exitProgress(0.64)).toEqual([0, 1, 1]);
    expect(exitProgress(0.96)).toEqual([1, 1, 1]);
    for (let step = 0; step <= 1000; step++) {
      const progress = step / 1000;
      expect(exitProgress(progress).filter(p => p > 0 && p < 1).length).toBeLessThanOrEqual(1);
      expect(scrollOffsets(progress)).toEqual(exitProgress(progress).map((value, i) => -slabs[i].travel * value));
    }
    expect(scrollOffsets(0).every(value => value === 0)).toBe(true);
    expect(scrollOffsets(1)).toEqual(slabs.map(slab => -slab.travel));
  });
  it("clamps entry and scroll outside their ranges", () => {
    expect(entranceProgress(-100)).toEqual([0, 0, 0]);
    expect(entranceProgress(9999)).toEqual([1, 1, 1]);
    expect(exitProgress(-1)).toEqual([0, 0, 0]);
    expect(exitProgress(2)).toEqual([1, 1, 1]);
  });
});

describe("local-only portfolio draft", () => {
  it("allows local use with no deployment markers", () => expect(isPortfolioPreviewAllowed("", "")).toBe(true));
  it.each(["production", "preview", "development"])("blocks the %s Vercel environment", environment => {
    expect(isPortfolioPreviewAllowed("", environment)).toBe(false);
    expect(isPortfolioPreviewAllowed("1", environment)).toBe(false);
  });
  it("blocks Vercel even without the environment name", () => expect(isPortfolioPreviewAllowed("1", "")).toBe(false));
});
