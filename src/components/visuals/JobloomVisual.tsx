"use client";

import { useState } from "react";
import styles from "./Visuals.module.css";

type SimState = "normal" | "failure" | "retry" | "recovery";

const STATES: Record<SimState, { label: string; tag: string; summary: string }> = {
  normal: {
    label: "Normal",
    tag: "Dispatching",
    summary:
      "The queue feeds concurrent workers holding active leases with heartbeats. Dependent DAG tasks wait until upstream steps finish.",
  },
  failure: {
    label: "Worker Failure",
    tag: "Lease Lost",
    summary:
      "Worker 2 stops sending heartbeats mid-task. Its lease expires so the orchestrator can safely reclaim the job.",
  },
  retry: {
    label: "Retry & Backoff",
    tag: "Backoff Loop",
    summary:
      "Transient failures orbit back through exponential backoff delays while idempotency protects against duplicate execution.",
  },
  recovery: {
    label: "Recovery / DLQ",
    tag: "Reclaimed",
    summary:
      "Worker 3 picks up the reclaimed job, or tasks that exhaust retries move to the dead-letter queue for inspection and replay.",
  },
};

export default function JobloomVisual() {
  const [state, setState] = useState<SimState>("normal");

  const w2Fault = state === "failure";
  const retryLit = state === "retry";
  const dlqLit = state === "recovery";
  const w3Active = state === "normal" || state === "recovery";

  return (
    <figure className={styles.plate}>
      <div className={styles.plateHeader}>
        <span className={styles.plateTitle}>
          <span className={styles.statusDot} />
          Jobloom Worker Topology
        </span>
        <span style={{ color: w2Fault ? "var(--accent)" : undefined }}>
          {STATES[state].tag}
        </span>
      </div>

      <div className={styles.canvasWrap}>
        {/* Radial hub-and-spoke topology, distinct from Reprism & IncidentFlow */}
        <svg
          className={styles.svg}
          viewBox="0 0 600 312"
          role="img"
          aria-label={`Jobloom radial distributed worker topology showing ${STATES[state].label}.`}
        >
          {/* Outer retry/backoff orbital arc */}
          <circle
            cx="260"
            cy="154"
            r="128"
            fill="none"
            stroke={retryLit ? "#FF5A36" : "#2D2D33"}
            strokeWidth={retryLit ? 2 : 1.2}
            strokeDasharray={retryLit ? "8 7" : "3 7"}
            className={retryLit ? styles.flowActive : undefined}
          />
          {retryLit && (
            <text
              x="260"
              y="300"
              textAnchor="middle"
              fill="#FF5A36"
              fontSize="11.5"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.08em"
            >
              EXPONENTIAL BACKOFF RETRY
            </text>
          )}

          {/* Spokes from center hub (260, 154) to 3 orbiting workers */}
          {[
            { x: 146, y: 92, active: state === "normal", fault: false },
            { x: 374, y: 92, active: state === "normal", fault: w2Fault },
            { x: 260, y: 248, active: w3Active, fault: false },
          ].map((spoke, i) => (
            <line
              key={i}
              x1="260"
              y1="154"
              x2={spoke.x}
              y2={spoke.y}
              stroke={spoke.fault ? "#FF5A36" : spoke.active ? "#F2EFE8" : "#3A3A40"}
              strokeWidth={spoke.active || spoke.fault ? 2 : 1.2}
              strokeDasharray={spoke.fault ? "4 5" : spoke.active ? "6 6" : "none"}
              className={spoke.active && !spoke.fault ? styles.flowActive : undefined}
            />
          ))}

          {/* Right side: DAG + DLQ links */}
          <line x1="306" y1="154" x2="462" y2="114" stroke="#424249" strokeWidth="1.2" />
          <line
            x1="298"
            y1="248"
            x2="462"
            y2="220"
            stroke={dlqLit ? "#FF5A36" : "#3B3B42"}
            strokeWidth={dlqLit ? 2 : 1.2}
            strokeDasharray={dlqLit ? "6 5" : "none"}
          />

          {/* Central Scheduler / Queue Ring */}
          <circle cx="260" cy="154" r="50" fill="#0B0B0C" stroke="#F2EFE8" strokeWidth="1.6" />
          <circle
            cx="260"
            cy="154"
            r="39"
            fill="none"
            stroke="#FF5A36"
            strokeWidth="1.2"
            strokeDasharray="18 10"
          />
          <text
            x="260"
            y="150"
            textAnchor="middle"
            fill="#F2EFE8"
            fontSize="12.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            QUEUE
          </text>
          <text
            x="260"
            y="167"
            textAnchor="middle"
            fill="#A09E98"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            REDIS + PG
          </text>

          {/* Orbiting Worker Nodes */}
          {[
            { cx: 146, cy: 92, label: "W1", sub: "active", fault: false, lit: state === "normal" },
            {
              cx: 374,
              cy: 92,
              label: "W2",
              sub: w2Fault ? "lost" : retryLit ? "retry" : "active",
              fault: w2Fault,
              lit: state === "normal" || w2Fault,
            },
            {
              cx: 260,
              cy: 248,
              label: "W3",
              sub: dlqLit ? "reclaimed" : "active",
              fault: false,
              lit: w3Active,
            },
          ].map((w) => (
            <g key={w.label}>
              <circle
                cx={w.cx}
                cy={w.cy}
                r="34"
                fill={w.fault ? "#1E120F" : "#121214"}
                stroke={w.fault ? "#FF5A36" : w.lit ? "#F2EFE8" : "#3E3E44"}
                strokeWidth={w.fault || w.lit ? 1.8 : 1.2}
              />
              <text
                x={w.cx}
                y={w.cy - 2}
                textAnchor="middle"
                fill={w.fault ? "#FF5A36" : "#F2EFE8"}
                fontSize="14"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="600"
              >
                {w.label}
              </text>
              <text
                x={w.cx}
                y={w.cy + 14}
                textAnchor="middle"
                fill={w.fault ? "#FF5A36" : "#A09E98"}
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {w.sub}
              </text>
            </g>
          ))}

          {/* DAG miniature graph on right */}
          <g transform="translate(462, 74)">
            <text
              x="0"
              y="0"
              fill="#F2EFE8"
              fontSize="11.5"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="500"
            >
              DAG Workflows
            </text>
            <line x1="16" y1="28" x2="64" y2="28" stroke="#4D4D54" strokeWidth="1.5" />
            <line x1="16" y1="28" x2="40" y2="62" stroke="#4D4D54" strokeWidth="1.5" />
            <line x1="64" y1="28" x2="96" y2="46" stroke="#4D4D54" strokeWidth="1.5" />
            <line x1="40" y1="62" x2="96" y2="46" stroke="#4D4D54" strokeWidth="1.5" />
            <circle cx="16" cy="28" r="6" fill="#FF5A36" />
            <circle cx="64" cy="28" r="6" fill="#151516" stroke="#F2EFE8" strokeWidth="1.5" />
            <circle cx="40" cy="62" r="6" fill="#151516" stroke="#F2EFE8" strokeWidth="1.5" />
            <circle cx="96" cy="46" r="6" fill="#151516" stroke="#A09E98" strokeWidth="1.5" />
          </g>

          {/* DLQ Replay Dock */}
          <g transform="translate(462, 198)">
            <circle
              cx="8"
              cy="12"
              r="6"
              fill={dlqLit ? "#FF5A36" : "#151516"}
              stroke={dlqLit ? "#FF5A36" : "#6E6D69"}
              strokeWidth="1.5"
            />
            <text
              x="24"
              y="16"
              fill={dlqLit ? "#FF5A36" : "#F2EFE8"}
              fontSize="12"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="500"
            >
              Dead-Letter
            </text>
            <text
              x="24"
              y="34"
              fill="#A09E98"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              Inspect &amp; Replay
            </text>
          </g>
        </svg>
      </div>

      <div className={styles.controls} role="tablist" aria-label="Jobloom topology state">
        {(Object.keys(STATES) as SimState[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={state === key}
            className={`${styles.controlBtn} ${state === key ? styles.controlBtnActive : ""}`}
            onClick={() => setState(key)}
          >
            {STATES[key].label}
          </button>
        ))}
      </div>

      <div className={styles.plateFooter} aria-live="polite">
        <span className={styles.plateCaptionTag}>{STATES[state].tag}</span>
        <span>{STATES[state].summary}</span>
      </div>
    </figure>
  );
}
