import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import HeroSystemGraphic from "./visuals/HeroSystemGraphic";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      <div className="container">
        <div className={styles.topline}>
          <span className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            Open to work
          </span>
          <span>India</span>
        </div>

        <div className={styles.nameBlock}>
          <h1 className={styles.name}>
            Shourya Tuhar<span className={styles.nameAccent}>.</span>
          </h1>
        </div>

        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <p className={styles.lead}>
              Building things that work beneath the surface.
            </p>
            <p className={styles.body}>
              I’m a computer science undergraduate and software engineer who
              enjoys building backend systems, distributed systems, and
              developer tools. Currently working on <strong>Reprism</strong> and{" "}
              <strong>Jobloom</strong>.
            </p>

            <div className={styles.actions}>
              <a href="#work" className={styles.primaryCta}>
                View selected work
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryCta}
              >
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.graphicCol}>
            <HeroSystemGraphic />
          </div>
        </div>
      </div>
    </section>
  );
}
