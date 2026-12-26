"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Visuals.module.css";

interface Driver {
  pos: number;
  code: string;
  name: string;
  gap: number; // Fractional gap behind P1 along track loop (0..1)
}

// Illustrative fictional running order (preferred front 3: VER, ANT, LEC)
const DRIVERS: Driver[] = [
  { pos: 1, code: "VER", name: "Max Verstappen", gap: 0.0 },
  { pos: 2, code: "ANT", name: "Kimi Antonelli", gap: 0.028 },
  { pos: 3, code: "LEC", name: "Charles Leclerc", gap: 0.056 },
  { pos: 4, code: "PIA", name: "Oscar Piastri", gap: 0.095 },
  { pos: 5, code: "NOR", name: "Lando Norris", gap: 0.125 },
  { pos: 6, code: "HAM", name: "Lewis Hamilton", gap: 0.16 },
  { pos: 7, code: "RUS", name: "George Russell", gap: 0.195 },
  { pos: 8, code: "ALO", name: "Fernando Alonso", gap: 0.24 },
  { pos: 9, code: "SAI", name: "Carlos Sainz", gap: 0.28 },
  { pos: 10, code: "ALB", name: "Alex Albon", gap: 0.325 },
  { pos: 11, code: "GAS", name: "Pierre Gasly", gap: 0.375 },
  { pos: 12, code: "TSU", name: "Yuki Tsunoda", gap: 0.42 },
  { pos: 13, code: "HUL", name: "Nico Hulkenberg", gap: 0.47 },
  { pos: 14, code: "OCO", name: "Esteban Ocon", gap: 0.52 },
  { pos: 15, code: "STR", name: "Lance Stroll", gap: 0.575 },
  { pos: 16, code: "LAW", name: "Liam Lawson", gap: 0.63 },
  { pos: 17, code: "BEA", name: "Oliver Bearman", gap: 0.69 },
  { pos: 18, code: "HAD", name: "Isack Hadjar", gap: 0.745 },
  { pos: 19, code: "BOR", name: "Gabriel Bortoleto", gap: 0.805 },
  { pos: 20, code: "DOO", name: "Jack Doohan", gap: 0.865 },
];

// Clean, high-speed street-circuit silhouette: long main straight, sweeping
// semicircular bowl, technical chicane section, fast backstretch return.
// Intentionally unlabeled to stay minimal and personal.
const TRACK_PATH =
  "M 96 292 " +
  "L 432 292 " +
  "Q 462 292 468 266 " +
  "L 480 206 " +
  "Q 486 184 468 176 " +
  "L 418 156 " +
  "Q 392 146 396 122 " +
  "L 404 92 " +
  "Q 408 66 378 62 " +
  "L 304 54 " +
  "Q 274 52 260 76 " +
  "C 242 108 186 112 162 84 " +
  "C 138 56 84 62 72 104 " +
  "L 58 156 " +
  "Q 52 178 72 192 " +
  "L 106 216 " +
  "Q 122 228 112 246 " +
  "L 88 268 " +
  "Q 76 292 96 292 Z";

const VIEWBOX_W = 540;
const VIEWBOX_H = 340;
const BASE_PROGRESS = 0.2; // Places P1 cleanly near the fast main straight on initial load
const LAP_MS = 26000;

export default function HeroSystemGraphic() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const markerRefs = useRef<(SVGGElement | null)[]>([]);
  const progressRef = useRef<number>(BASE_PROGRESS);
  const selectedRef = useRef<number | null>(null);

  const [selectedPos, setSelectedPos] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const [showOrder, setShowOrder] = useState(false);

  // Sync ref for rAF loop without triggering re-renders
  selectedRef.current = selectedPos;

  useEffect(() => {
    const pathEl = pathRef.current;
    const wrapEl = wrapRef.current;
    if (!pathEl || !wrapEl) return;

    const totalLength = pathEl.getTotalLength();
    if (!totalLength) return;

    const placeDrivers = (progress: number, elapsedSec: number) => {
      DRIVERS.forEach((driver, i) => {
        const g = markerRefs.current[i];
        if (!g) return;

        // Subtle organic spacing oscillation keeps pack alive while preserving order
        const wobble =
          driver.pos === 1
            ? 0
            : Math.sin(elapsedSec * 0.65 + driver.pos * 1.1) * 0.0022;
        const t = ((progress - driver.gap + wobble) % 1 + 1) % 1;
        const pt = pathEl.getPointAtLength(t * totalLength);
        g.setAttribute("transform", `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);

        if (selectedRef.current === driver.pos) {
          setTooltipPos({
            x: (pt.x / VIEWBOX_W) * 100,
            y: (pt.y / VIEWBOX_H) * 100,
          });
        }
      });
    };

    // Always place cars immediately for SSR/static/paused first paint
    placeDrivers(progressRef.current, 0);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let isVisible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsedSec = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      if (isVisible) {
        elapsedSec += dt / 1000;
        progressRef.current = (progressRef.current + dt / LAP_MS) % 1;
        placeDrivers(progressRef.current, elapsedSec);
      }

      rafId = isVisible ? requestAnimationFrame(tick) : null;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleNow = Boolean(entries[0]?.isIntersecting);
        if (visibleNow && !isVisible) {
          isVisible = true;
          lastTime = performance.now();
          if (rafId === null) rafId = requestAnimationFrame(tick);
        } else if (!visibleNow && isVisible) {
          isVisible = false;
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(wrapEl);
    rafId = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Recompute tooltip coordinates immediately when user clicks/focuses a driver while paused
  const focusDriver = (pos: number) => {
    setSelectedPos(pos);
    const pathEl = pathRef.current;
    const driver = DRIVERS.find((d) => d.pos === pos);
    if (!pathEl || !driver) return;
    const totalLength = pathEl.getTotalLength();
    if (!totalLength) return;
    const t = ((progressRef.current - driver.gap) % 1 + 1) % 1;
    const pt = pathEl.getPointAtLength(t * totalLength);
    setTooltipPos({
      x: (pt.x / VIEWBOX_W) * 100,
      y: (pt.y / VIEWBOX_H) * 100,
    });
  };

  const activeDriver =
    selectedPos !== null ? DRIVERS.find((d) => d.pos === selectedPos) : null;

  // Keep tooltip safely inside viewport horizontally
  const tooltipStyle = tooltipPos
    ? {
        left: `${Math.min(82, Math.max(18, tooltipPos.x))}%`,
        top: `${Math.max(16, tooltipPos.y)}%`,
      }
    : undefined;

  return (
    <div ref={wrapRef} className={styles.circuitWrap}>
      <div
        className={styles.circuitStage}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as Element).tagName === "svg") {
            setSelectedPos(null);
            setTooltipPos(null);
          }
        }}
      >
        <svg
          className={styles.circuitSvg}
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          role="img"
          aria-label="Minimal interactive circuit simulation showing 20 moving car markers. Hover, tap, or tab to inspect driver name and simulated position."
        >
          {/* Soft dark track bed */}
          <path
            d={TRACK_PATH}
            fill="none"
            stroke="#1C1C20"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Main circuit outline */}
          <path
            ref={pathRef}
            d={TRACK_PATH}
            fill="none"
            stroke="rgba(242, 239, 238, 0.36)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Minimal start / finish line tick across the main straight */}
          <line
            x1="218"
            y1="283"
            x2="218"
            y2="301"
            stroke="rgba(242, 239, 238, 0.55)"
            strokeWidth="1.5"
          />

          {/* Moving car markers (rendered back-to-front so P1 stays crisp on top) */}
          {[...DRIVERS].reverse().map((driver) => {
            const arrayIdx = DRIVERS.findIndex((d) => d.pos === driver.pos);
            const isP1 = driver.pos === 1;
            const isTop3 = driver.pos <= 3;
            const isSelected = selectedPos === driver.pos;
            const r = isP1 ? 5.6 : isTop3 ? 4.5 : 3.1;
            const fill = isP1
              ? "#FF5A36"
              : isTop3
              ? "#F2EFE8"
              : isSelected
              ? "#FF5A36"
              : "#85837E";

            return (
              <g
                key={driver.code}
                ref={(el) => {
                  markerRefs.current[arrayIdx] = el;
                }}
                className={styles.carMarker}
                role="button"
                tabIndex={0}
                aria-label={`P${driver.pos} ${driver.name} (${driver.code})`}
                onMouseEnter={() => focusDriver(driver.pos)}
                onMouseLeave={() => {
                  setSelectedPos(null);
                  setTooltipPos(null);
                }}
                onFocus={() => focusDriver(driver.pos)}
                onBlur={() => {
                  setSelectedPos(null);
                  setTooltipPos(null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (selectedPos === driver.pos) {
                    setSelectedPos(null);
                    setTooltipPos(null);
                  } else {
                    focusDriver(driver.pos);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    focusDriver(driver.pos);
                  } else if (e.key === "Escape") {
                    setSelectedPos(null);
                    setTooltipPos(null);
                  }
                }}
              >
                {/* Invisible hit target for effortless hover/touch */}
                <circle cx="0" cy="0" r="12" fill="transparent" />
                {/* Selection / lead halo */}
                <circle
                  className={styles.carRing}
                  cx="0"
                  cy="0"
                  r={r + 4.5}
                  fill="none"
                  stroke={isP1 || isSelected ? "#FF5A36" : "#F2EFE8"}
                  strokeWidth="1.2"
                  opacity={isSelected ? 0.95 : isP1 ? 0.45 : 0}
                />
                <circle cx="0" cy="0" r={r} fill={fill} />
              </g>
            );
          })}
        </svg>

        {activeDriver && tooltipStyle && (
          <div
            className={styles.circuitTooltip}
            style={tooltipStyle}
            role="status"
            aria-live="polite"
          >
            <div className={styles.tooltipTop}>
              <span>P{activeDriver.pos}</span>
              <span className={styles.tooltipCode}>{activeDriver.code}</span>
            </div>
            <div className={styles.tooltipName}>{activeDriver.name}</div>
          </div>
        )}

        {showOrder && (
          <div
            className={styles.orderPanel}
            role="region"
            aria-label="Simulated running order"
          >
            {DRIVERS.map((driver) => {
              const isSelected = selectedPos === driver.pos;
              return (
                <button
                  key={driver.code}
                  type="button"
                  className={`${styles.orderRow} ${
                    isSelected ? styles.orderRowActive : ""
                  }`}
                  onClick={() => focusDriver(driver.pos)}
                >
                  <span
                    className={`${styles.orderPos} ${
                      driver.pos <= 3 ? styles.orderPosLead : ""
                    }`}
                  >
                    P{driver.pos}
                  </span>
                  <span className={styles.orderName}>{driver.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className={styles.circuitControls}>
        <span>Illustrative simulation</span>
        <button
          type="button"
          className={styles.circuitToggle}
          aria-expanded={showOrder}
          onClick={() => setShowOrder((v) => !v)}
        >
          {showOrder ? "Hide order" : "Running order"}
        </button>
      </div>
    </div>
  );
}
