import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteNav from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav isHome={false} />
      <main
        id="main-content"
        className="container"
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "24px",
          paddingBlock: "64px",
        }}
      >
        <span className="eyebrow">
          <span className="eyebrowNum">ERR 404</span> / ROUTE NOT FOUND
        </span>
        <h1
          style={{
            fontSize: "clamp(3.6rem, 12vw, 8.5rem)",
            fontWeight: 600,
            letterSpacing: "-0.055em",
            lineHeight: 0.9,
          }}
        >
          Signal lost<span style={{ color: "var(--accent)" }}>.</span>
        </h1>
        <p
          style={{
            maxWidth: "46ch",
            color: "var(--ink-body)",
            fontSize: "1.02rem",
          }}
        >
          This page does not exist. Head back home or jump straight to my work.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", paddingTop: "8px" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 20px",
              background: "var(--ink)",
              color: "var(--bg)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Return home
          </Link>
          <Link
            href="/#work"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "12px 20px",
              border: "1px solid var(--line-strong)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Selected work
          </Link>
        </div>
      </main>
    </>
  );
}
