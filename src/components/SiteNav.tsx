"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE } from "@/data/site";
import styles from "./SiteNav.module.css";

const NAV_ITEMS = [
  { id: "work", index: "01", label: "Work", href: "/#work" },
  { id: "experience", index: "02", label: "Experience", href: "/#experience" },
  { id: "about", index: "03", label: "About", href: "/#about" },
  { id: "contact", index: "04", label: "Contact", href: "/#contact" },
];

export default function SiteNav({ isHome = true }: { isHome?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScrollState = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0);

      if (!isHome) {
        setActive("work");
        return;
      }

      // Keep nav clear while hero occupies the top of the viewport
      const workEl = document.getElementById("work");
      if (workEl && window.scrollY + 220 < workEl.offsetTop) {
        setActive("");
        return;
      }

      // Pick the section whose top is closest above the reading line
      const probeY = window.scrollY + window.innerHeight * 0.32;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          current = item.id;
        }
      }

      // Near page bottom, highlight contact
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 40) {
        current = "contact";
      }

      setActive(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link
            href={isHome ? "#top" : "/"}
            className={styles.brand}
            aria-label="Shourya Tuhar Home"
            onClick={() => setOpen(false)}
          >
            <svg
              className={styles.monogram}
              viewBox="0 0 40 40"
              aria-hidden="true"
            >
              <rect width="40" height="40" fill="#101012" stroke="#303034" />
              <path
                d="M9 13h11v4h-7v2.5h7V29H9v-4h7v-2.5H9V13z"
                fill="#F2EFE8"
              />
              <path d="M22 13h10v4h-3v12h-4V17h-3v-4z" fill="#F2EFE8" />
              <rect x="29" y="25" width="4" height="4" fill="#FF5A36" />
            </svg>
            <span className={styles.wordmark}>Shourya Tuhar</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={isHome ? `#${item.id}` : item.href}
                className={`${styles.navLink} ${
                  active === item.id ? styles.navLinkActive : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={15} /> : <Menu size={15} />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {open && (
        <div
          id="mobile-navigation"
          className={styles.drawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className={styles.drawerLinks} aria-label="Mobile menu links">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={isHome ? `#${item.id}` : item.href}
                className={`${styles.drawerLink} ${
                  active === item.id ? styles.drawerLinkActive : ""
                }`}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className={styles.drawerIdx}>{item.index}</span>
              </Link>
            ))}
          </nav>

          <div className={styles.drawerMeta}>
            <span>{SITE.email}</span>
            <div className={styles.drawerSocials}>
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
