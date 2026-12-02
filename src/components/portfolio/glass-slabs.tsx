"use client";

import React, { useEffect, useId, useRef } from "react";
import { entranceDuration, entranceOffsets, glassMaterial, slabMaterials, slabs, scrollOffsets } from "@/lib/portfolio-motion";
import styles from "./portfolio.module.css";

// Document-memory only: survives client navigation, never stored in cookies or browser storage.
let entranceStartedAt: number | null = null;
let entranceFinished = false;

export default function GlassSlabs() {
  const id = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const layerRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const hero = svg?.closest("section");
    if (!svg || !hero) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let entering = false;

    const paint = (offsets: number[], phase: string) => {
      svg.dataset.phase = phase;
      offsets.forEach((offset, i) => {
        const layer = layerRefs.current[i];
        if (layer) layer.style.transform = `translateY(${offset}px)`;
      });
    };
    const paintScroll = () => {
      frame = 0;
      paint(reduced.matches ? [0, 0, 0] : scrollOffsets(window.scrollY / Math.max(1, hero.offsetHeight)), reduced.matches ? "static" : "scroll");
    };
    const tick = (time: number) => {
      const elapsed = time - (entranceStartedAt ?? time);
      paint(entranceOffsets(elapsed), "entry");
      if (elapsed < entranceDuration) frame = requestAnimationFrame(tick);
      else { entering = false; entranceFinished = true; paintScroll(); }
    };
    const startEntrance = () => {
      entering = true;
      // Reuse the start time through React StrictMode's setup/cleanup cycle.
      entranceStartedAt ??= performance.now();
      paint(entranceOffsets(performance.now() - entranceStartedAt), "entry");
      frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      // Anchor/scroll restoration can emit scroll without leaving the top.
      if (entering && window.scrollY < 2) return;
      if (entering) { entering = false; entranceFinished = true; }
      cancelAnimationFrame(frame);
      if (!entranceFinished && !reduced.matches && window.scrollY < 2) startEntrance();
      else frame = requestAnimationFrame(paintScroll);
    };
    const onResize = () => { if (!entering) onScroll(); };
    const onMotionChange = () => {
      entering = false;
      entranceFinished = true;
      cancelAnimationFrame(frame);
      paintScroll();
    };
    const restored = (event: PageTransitionEvent) => { if (event.persisted) onMotionChange(); };

    const initialAnchor = window.location.hash;
    if (!entranceFinished && !reduced.matches && window.scrollY < 2 && (!initialAnchor || initialAnchor === "#inicio")) {
      startEntrance();
    } else {
      // A deep link has not consumed the entrance. Wait for the first return to the top.
      if (reduced.matches) entranceFinished = true;
      paintScroll();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("resize", onResize);
    window.addEventListener("pageshow", restored);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pageshow", restored);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 600 620" preserveAspectRatio="xMidYMid meet" fill="none"
      aria-hidden="true" focusable="false" className={styles.slabs} data-phase="pending" data-testid="glass-slabs">
      <defs>{slabMaterials.map((material, i) => (
        <linearGradient key={i} id={`${id}-glass-${i}`} x1="10%" y1="0%" x2="80%" y2="100%">
          {glassMaterial.stops.map(stop => <stop key={stop.offset} offset={stop.offset}
            stopColor={stop.white ? "#FFFFFF" : material.top} stopOpacity={stop.alpha} />)}
        </linearGradient>
      ))}</defs>
      {slabs.map((slab, i) => <g key={i} ref={node => { layerRefs.current[i] = node; }}
        data-layer={i} data-travel={slab.travel} opacity="1" style={{ transform: `translateY(${-slab.travel}px)` }}>
        {slab.faces.map(face => <polygon key={face.name} data-face={face.name}
          points={face.points.map(point => point.join(",")).join(" ")}
          fill={face.name === "top" ? `url(#${id}-glass-${i})` : face.fill}
          fillOpacity={face.name === "top" ? 1 : face.name === "front" ? glassMaterial.frontAlpha : glassMaterial.sideAlpha}
          stroke={face.name === "top" ? "#FFFFFF" : face.fill}
          strokeOpacity={face.name === "top" ? glassMaterial.edgeAlpha : 0.4}
          strokeWidth={face.name === "top" ? 1.35 : 0.7} strokeLinejoin="round" />)}
      </g>)}
    </svg>
  );
}
