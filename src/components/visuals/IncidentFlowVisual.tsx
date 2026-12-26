"use client";

import { useState } from "react";
import styles from "./Visuals.module.css";

const PHASES = [
  {
    id: "detect",
    label: "DETECT",
    note: "Idempotent monitoring webhooks ingest alerts without duplicating active incidents.",
  },
  {
    id: "triage",
    label: "TRIAGE",
    note: "Severity and responders are assigned under role-based access workflows.",
  },
  {
    id: "investigate",
    label: "INVESTIGATE",
    note: "Updates land as atomic entries on a persistent timeline so nothing gets lost.",
  },
  {
    id: "resolve",
    label: "RESOLVE",
    note: "Mitigation closes the loop and feeds reliability analytics and OpenAPI records.",
  },
];

// 4 circular arc paths around (160, 140), radius 96
const ARCS = [
  "M 160 44 A 96 96 0 0 1 256 140",
  "M 256 140 A 96 96 0 0 1 160 236",
  "M 160 236 A 96 96 0 0 1 64 140",
  "M 64 140 A 96 96 0 0 1 160 44",
];

const LABEL_POS = [
  { x: 236, y: 66, anchor: "start" as const },
  { x: 236, y: 222, anchor: "start" as const },
  { x: 84, y: 222, anchor: "end" as const },
  { x: 84, y: 66, anchor: "end" as const },
];

export default function IncidentFlowVisual() {
  const [active, setActive] = useState(2);

  return (
    <figure className={styles.plate}>
      <div className={styles.plateHeader}>
        <span className={styles.plateTitle}>
          <span className={styles.statusDot} />
          Incident Lifecycle Dial
        </span>
        <span>Select Stage</span>
      </div>

      <div className={styles.canvasWrap}>
        {/* Circular dial visual, distinct from Reprism & Jobloom */}
        <svg
          className={styles.svg}
          viewBox="0 0 460 280"
          role="img"
          aria-label={`IncidentFlow circular lifecycle diagram at stage ${PHASES[active].label}.`}
        >
          {/* Base reference ring */}
          <circle cx="230" cy="140" r="108" fill="none" stroke="#242428" strokeWidth="1" />
          <circle cx="230" cy="140" r="68" fill="#101012" stroke="#303034" strokeWidth="1" />

          {/* Quadrant arcs shifted by +70 on x */}
          {ARCS.map((d, idx) => {
            const isActive = idx === active;
            const pos = LABEL_POS[idx];
            return (
              <g
                key={PHASES[idx].id}
                transform="translate(70, 0)"
                className={styles.nodeInteractive}
                role="button"
                tabIndex={0}
                aria-label={`${PHASES[idx].label}: ${PHASES[idx].note}`}
                onClick={() => setActive(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(idx);
                  }
                }}
              >
                <path
                  d={d}
                  fill="none"
                  stroke={isActive ? "#FF5A36" : idx < active ? "#F2EFE8" : "#38383E"}
                  strokeWidth={isActive ? 10 : 6}
                  strokeLinecap="butt"
                />
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor={pos.anchor}
                  fill={isActive ? "#FF5A36" : "#A09E98"}
                  fontSize="11.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="0.08em"
                >
                  0{idx + 1} {PHASES[idx].label}
                </text>
              </g>
            );
          })}

          {/* Center readout */}
          <text
            x="230"
            y="134"
            textAnchor="middle"
            fill="#FF5A36"
            fontSize="10.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.12em"
          >
            STAGE 0{active + 1}
          </text>
          <text
            x="230"
            y="156"
            textAnchor="middle"
            fill="#F2EFE8"
            fontSize="14.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            {PHASES[active].label}
          </text>
        </svg>
      </div>

      <div className={styles.controls} role="tablist" aria-label="IncidentFlow lifecycle stage">
        {PHASES.map((phase, idx) => (
          <button
            key={phase.id}
            type="button"
            role="tab"
            aria-selected={active === idx}
            className={`${styles.controlBtn} ${active === idx ? styles.controlBtnActive : ""}`}
            onClick={() => setActive(idx)}
          >
            {phase.label}
          </button>
        ))}
      </div>

      <div className={styles.plateFooter} aria-live="polite">
        <span className={styles.plateCaptionTag}>{PHASES[active].label}</span>
        <span>{PHASES[active].note}</span>
      </div>
    </figure>
  );
}
