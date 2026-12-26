import styles from "./Visuals.module.css";

export function HostSentinelVisual() {
  const layers = [
    { label: "OS & Kernel", w: 420 },
    { label: "Network & Firewall", w: 360 },
    { label: "Auth & Privileges", w: 300 },
    { label: "Persistence", w: 240 },
    { label: "Packages", w: 180 },
  ];

  return (
    <figure className={styles.plate}>
      <div className={styles.plateHeader}>
        <span className={styles.plateTitle}>
          <span className={styles.statusDot} />
          Host Audit Layers
        </span>
        <span>Linux · macOS · Windows</span>
      </div>
      <div className={styles.canvasWrap}>
        <svg
          className={styles.svg}
          viewBox="0 0 600 220"
          role="img"
          aria-label="Layered host security auditing checks outputting HTML, PDF, and JSON reports."
        >
          {layers.map((layer, i) => {
            const y = 18 + i * 38;
            const highlight = i === 2;
            return (
              <g key={layer.label}>
                <rect
                  x="24"
                  y={y}
                  width={layer.w}
                  height="28"
                  fill={highlight ? "#1B110F" : "#141417"}
                  stroke={highlight ? "#FF5A36" : "#3A3A40"}
                />
                <text
                  x="38"
                  y={y + 18.5}
                  fill={highlight ? "#FF5A36" : "#F2EFE8"}
                  fontSize="11.5"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {layer.label}
                </text>
                <line
                  x1={24 + layer.w}
                  y1={y + 14}
                  x2="510"
                  y2={y + 14}
                  stroke={highlight ? "#FF5A36" : "#303034"}
                  strokeDasharray="3 4"
                />
              </g>
            );
          })}
          <text
            x="576"
            y="112"
            textAnchor="end"
            fill="#A09E98"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            HTML
          </text>
          <text
            x="576"
            y="130"
            textAnchor="end"
            fill="#A09E98"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            PDF
          </text>
          <text
            x="576"
            y="148"
            textAnchor="end"
            fill="#A09E98"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            JSON
          </text>
        </svg>
      </div>
    </figure>
  );
}

export function ScreenRecaptureVisual() {
  return (
    <figure className={styles.plate}>
      <div className={styles.plateHeader}>
        <span className={styles.plateTitle}>
          <span className={styles.statusDot} />
          Spatial + FFT Analysis
        </span>
        <span>142 Images</span>
      </div>
      <div className={styles.canvasWrap}>
        <svg
          className={styles.svg}
          viewBox="0 0 600 170"
          role="img"
          aria-label="Comparison between natural photo spectrum and periodic moiré interference from recaptured digital screens."
        >
          <rect x="24" y="18" width="250" height="126" fill="#101012" stroke="#36363C" />
          <path
            d="M 40 96 Q 82 54, 128 84 T 218 70 L 258 92"
            fill="none"
            stroke="#F2EFE8"
            strokeWidth="1.8"
          />
          <text x="38" y="42" fill="#F2EFE8" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
            GENUINE PHOTO
          </text>
          <text x="38" y="130" fill="#A09E98" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            Natural spectrum
          </text>

          <rect x="326" y="18" width="250" height="126" fill="#15100F" stroke="#FF5A36" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line
              key={`v-${i}`}
              x1={354 + i * 32}
              y1="48"
              x2={354 + i * 32 + 12}
              y2="114"
              stroke="rgba(255,90,54,0.45)"
              strokeWidth="1"
            />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <line
              key={`h-${i}`}
              x1="342"
              y1={58 + i * 16}
              x2="560"
              y2={58 + i * 16 + 6}
              stroke="rgba(255,90,54,0.34)"
              strokeWidth="1"
            />
          ))}
          <text x="340" y="42" fill="#FF5A36" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
            SCREEN RECAPTURE
          </text>
          <text x="340" y="130" fill="#C4C1BB" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            FFT moiré grid
          </text>
        </svg>
      </div>
      <div className={styles.plateFooter}>
        <span>Best validation: 86.21% · Evaluation: 78.87% · 142 hand-collected images.</span>
      </div>
    </figure>
  );
}

export function DocIntelVisual() {
  return (
    <figure className={styles.plate}>
      <div className={styles.plateHeader}>
        <span className={styles.plateTitle}>
          <span className={styles.statusDot} />
          PDF Structure &amp; Matching
        </span>
        <span>FastAPI</span>
      </div>
      <div className={styles.canvasWrap}>
        <svg
          className={styles.svg}
          viewBox="0 0 600 148"
          role="img"
          aria-label="PDF outline hierarchy connected to viewpoint search and resume matching."
        >
          {[
            { x: 24, y: 18, w: 188, label: "1.0 Section" },
            { x: 54, y: 52, w: 158, label: "1.1 Subheading" },
            { x: 54, y: 86, w: 158, label: "1.2 Subheading" },
            { x: 24, y: 118, w: 188, label: "2.0 Section" },
          ].map((item, i) => (
            <g key={item.label}>
              <rect
                x={item.x}
                y={item.y}
                width={item.w}
                height="24"
                fill="#141417"
                stroke={i === 1 ? "#FF5A36" : "#3A3A40"}
              />
              <text
                x={item.x + 12}
                y={item.y + 16}
                fill={i === 1 ? "#FF5A36" : "#F2EFE8"}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {item.label}
              </text>
            </g>
          ))}
          <path d="M 212 64 C 280 64, 290 64, 356 64" fill="none" stroke="#FF5A36" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 212 98 C 280 98, 290 98, 356 98" fill="none" stroke="#424249" strokeWidth="1.2" />
          <rect x="356" y="38" width="220" height="82" fill="#101012" stroke="#36363C" />
          <text x="376" y="68" fill="#F2EFE8" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="500">
            Viewpoint &amp; Match
          </text>
          <text x="376" y="92" fill="#A09E98" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            Outline extraction
          </text>
          <text x="376" y="109" fill="#A09E98" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            Resume-to-role match
          </text>
        </svg>
      </div>
    </figure>
  );
}
