"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/data/site";
import styles from "./Sections.module.css";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE.email);
      ok = true;
    } catch {
      try {
        const el = document.createElement("textarea");
        el.value = SITE.email;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        ok = document.execCommand("copy");
        document.body.removeChild(el);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <>
      <section
        className={styles.contact}
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h2 className={styles.contactHeadline} id="contact-heading">
            Let’s talk<span className={styles.contactAccent}>.</span>
          </h2>

          <div className={styles.contactGrid}>
            <div className={styles.emailBlock}>
              <p className={styles.contactNote}>
                Open to software engineering internships, full-time roles, and
                conversations about backend systems, developer tools, or
                motorsport.
              </p>

              <a href={`mailto:${SITE.email}`} className={styles.emailLink}>
                {SITE.email}
              </a>

              <div className={styles.emailActions}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={styles.copyBtn}
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      Copy address
                    </>
                  )}
                </button>
                <a
                  href={SITE.gmailCompose}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineBtn}
                >
                  <Mail size={14} aria-hidden="true" />
                  Open in Gmail
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <nav className={styles.socialList} aria-label="Social profiles">
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialRow}
                >
                  <span>{s.label}</span>
                  <span className={styles.socialMeta}>
                    <span>{s.handle}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span className={styles.footerMark}>
            Shourya Tuhar <span>·</span> {SITE.year}
          </span>
          <a href="#top" className={styles.topBtn}>
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
