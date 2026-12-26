"use client";

import { useState } from "react";
import styles from "./Visuals.module.css";

type Mode = "capture" | "verify";

const COPY: Record<Mode, { tag: string; text: string }> = {
  capture: {
    tag: "Capture Evidence",
    text: "The Chrome MV3 extension records clicks, screenshots, console errors, and failed requests into one chronological session timeline.",
  },
  verify: {
    tag: "Verify Supported Fix",
    text: "For supported Playwright checks, developers run verification directly from the report and log the resulting evidence.",
  },
};

export default function ReprismVisual() {
  const [mode, setMode] = useState<Mode>("capture");
  const isVerify = mode === "verify";

  return (
    <figure className={styles.plate}>
      <div className={styles.plateHeader}>
        <span className={styles.plateTitle}>
          <span className={styles.statusDot} />
          Reprism Session Flow
        </span>
        <span>{isVerify ? "Playwright Check" : "Recording"}</span>
      </div>

      <div className={styles.canvasWrap}>
        <svg
          className={styles.svg}
          viewBox="0 0 600 250"
          role="img"
          aria-label="Reprism browser session illustration showing interaction path, event timeline, and supported Playwright verification."
        >
          {/* Abstract viewport outline (no UI screenshot) */}
          <rect
            x="24"
            y="18"
            width="552"
            height="122"
            fill="#0D0D0F"
            stroke={isVerify ? "#46464E" : "#3A3A40"}
            strokeWidth="1.2"
          />
          <line x1="24" y1="42" x2="576" y2="42" stroke="#252529" />
          <text
            x="40"
            y="34"
            fill="#A09E98"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.08em"
          >
            BROWSER SESSION · MV3
          </text>
          <text
            x="560"
            y="34"
            textAnchor="end"
            fill={isVerify ? "#F2EFE8" : "#FF5A36"}
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            {isVerify ? "CHECK READY" : "REC"}
          </text>

          {/* Sweeping cursor interaction path */}
          <path
            d="M 68 88 C 148 54, 198 118, 294 82 C 378 52, 434 118, 524 88"
            fill="none"
            stroke={isVerify ? "#F2EFE8" : "#FF5A36"}
            strokeWidth="2.2"
            strokeDasharray={isVerify ? "none" : "7 6"}
            className={!isVerify ? styles.flowActive : undefined}
          />

          {/* Capture pins along interaction path */}
          {[
            { cx: 68, cy: 88, label: "1 CLICK", sub: "0.2s", fault: false },
            { cx: 294, cy: 82, label: "2 ERROR", sub: "console", fault: true },
            { cx: 524, cy: 88, label: isVerify ? "3 VERIFY" : "3 NET FAIL", sub: isVerify ? "playwright" : "status", fault: isVerify },
          ].map((pin) => (
            <g key={pin.label}>
              <circle
                cx={pin.cx}
                cy={pin.cy}
                r="11"
                fill="#0B0B0C"
                stroke={pin.fault ? "#FF5A36" : "#F2EFE8"}
                strokeWidth="2"
              />
              <circle
                cx={pin.cx}
                cy={pin.cy}
                r="3.5"
                fill={pin.fault ? "#FF5A36" : "#F2EFE8"}
              />
              <text
                x={pin.cx}
                y="124"
                textAnchor={pin.cx < 120 ? "start" : pin.cx > 480 ? "end" : "middle"}
                fill={pin.fault ? "#FF5A36" : "#F2EFE8"}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="0.06em"
              >
                {pin.label}
              </text>
            </g>
          ))}

          {/* Timeline filmstrip track below */}
          <line x1="24" y1="184" x2="576" y2="184" stroke="#303034" strokeWidth="1.5" />
          <line
            x1="24"
            y1="184"
            x2={isVerify ? "576" : "396"}
            y2="184"
            stroke="#FF5A36"
            strokeWidth="3"
          />

          {[
            { x: 24, label: "Interaction", active: true },
            { x: 204, label: "Screenshot", active: true },
            { x: 384, label: "Share Link", active: true },
            { x: 576, label: "Playwright Check", active: isVerify },
          ].map((tick, i) => (
            <g key={tick.label}>
              <line
                x1={tick.x}
                y1="172"
                x2={tick.x}
                y2="196"
                stroke={tick.active ? "#FF5A36" : "#44444B"}
                strokeWidth="2"
              />
              <text
                x={tick.x}
                y="222"
                textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"}
                fill={tick.active ? "#F2EFE8" : "#A09E98"}
                fontSize="12"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="500"
              >
                {tick.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className={styles.controls} role="tablist" aria-label="Reprism mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "capture"}
          className={`${styles.controlBtn} ${mode === "capture" ? styles.controlBtnActive : ""}`}
          onClick={() => setMode("capture")}
        >
          Capture Evidence
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "verify"}
          className={`${styles.controlBtn} ${mode === "verify" ? styles.controlBtnActive : ""}`}
          onClick={() => setMode("verify")}
        >
          Verify Fix
        </button>
      </div>

      <div className={styles.plateFooter} aria-live="polite">
        <span className={styles.plateCaptionTag}>{COPY[mode].tag}</span>
        <span>{COPY[mode].text}</span>
        <span className={styles.plateNote}>
          Automated verification applies to supported Playwright checks only.
        </span>
      </div>
    </figure>
  );
}
