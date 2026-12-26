import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import styles from "./Sections.module.css";

export default function AboutSection() {
  return (
    <section
      className={styles.sectionAlt}
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <span className="eyebrow">About</span>
        <h2 className={styles.sectionTitle} id="about-heading">
          A little more human.
        </h2>

        <div className={styles.aboutGrid}>
          <div>
            <p className={styles.aboutStatement}>
              I’m a computer science undergraduate in India who likes knowing{" "}
              <span className={styles.aboutStatementAccent}>
                how things actually work.
              </span>
            </p>

            <div className={styles.aboutCopy}>
              <p>
                Most of my coding time goes into backend systems, distributed
                infrastructure, developer tools, and security tooling. I enjoy
                digging beneath the surface of software, understanding what
                breaks, and fixing things cleanly.
              </p>
              <p>
                Right now I’m putting most of that energy into Reprism and
                Jobloom.
              </p>
            </div>

            {/* Single restrained motorsport-inspired racing line graphic */}
            <div className={styles.aboutGraphic} aria-hidden="true">
              <svg viewBox="0 0 420 68" width="100%" height="68">
                <line x1="0" y1="52" x2="420" y2="52" stroke="#29292D" strokeWidth="1" />
                <path
                  d="M 0 52 L 96 52 C 152 52, 168 14, 232 14 C 288 14, 300 44, 356 44 L 420 44"
                  fill="none"
                  stroke="#3E3E44"
                  strokeWidth="1.5"
                />
                <path
                  d="M 0 52 C 110 52, 164 10, 234 14 C 296 18, 304 44, 420 44"
                  fill="none"
                  stroke="#FF5A36"
                  strokeWidth="2"
                />
                <circle cx="234" cy="14" r="3.5" fill="#FF5A36" />
              </svg>
            </div>
          </div>

          <div className={styles.outsidePanel} id="outside">
            <span className={styles.outsideLabel}>Outside of code</span>

            <div className={styles.outsideRow}>
              <h3 className={styles.outsideTitle}>Formula 1</h3>
              <p className={styles.outsideDesc}>
                Interested in race strategy, motorsport engineering, and
                wheel-to-wheel battles.
              </p>
            </div>

            <div className={styles.outsideRow}>
              <h3 className={styles.outsideTitle}>Training</h3>
              <p className={styles.outsideDesc}>
                Gym, strength training, and staying active.
              </p>
              <a
                href={SITE.playlists.gym}
                target="_blank"
                rel="noreferrer"
                className={styles.outsideLink}
              >
                Gym playlist <ArrowUpRight size={12} />
              </a>
            </div>

            <div className={styles.outsideRow}>
              <h3 className={styles.outsideTitle}>Music</h3>
              <p className={styles.outsideDesc}>
                Usually playing while I work.
              </p>
              <a
                href={SITE.playlists.music}
                target="_blank"
                rel="noreferrer"
                className={styles.outsideLink}
              >
                Listening playlist <ArrowUpRight size={12} />
              </a>
            </div>

            <div className={styles.outsideRow}>
              <h3 className={styles.outsideTitle}>Machines &amp; engineering</h3>
              <p className={styles.outsideDesc}>
                Curious about how engines, industrial machines, and complex
                hardware work.
              </p>
            </div>

            <div className={styles.outsideRow}>
              <h3 className={styles.outsideTitle}>Travelling</h3>
              <p className={styles.outsideDesc}>
                Interested in exploring the whole world and capturing it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
