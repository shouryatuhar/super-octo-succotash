import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECT,
  FLAGSHIP_PROJECTS,
  ProjectItem,
} from "@/data/projects";
import ReprismVisual from "./visuals/ReprismVisual";
import JobloomVisual from "./visuals/JobloomVisual";
import IncidentFlowVisual from "./visuals/IncidentFlowVisual";
import styles from "./SelectedWork.module.css";

function renderFlagshipVisual(visual: ProjectItem["visual"]) {
  if (visual === "reprism") return <ReprismVisual />;
  if (visual === "jobloom") return <JobloomVisual />;
  return null;
}

export default function SelectedWork() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="eyebrow">Selected Work</span>
            <h2 className={styles.heading} id="work-heading">
              Projects
            </h2>
          </div>
          <p className={styles.sub}>
            Currently building Reprism and Jobloom alongside deployed tools and
            security experiments.
          </p>
        </div>

        {/* 01 Reprism & 02 Jobloom */}
        {FLAGSHIP_PROJECTS.map((project, idx) => (
          <article
            key={project.slug}
            className={`${styles.flagshipSpread} ${
              idx === 1 ? styles.flagshipReversed : ""
            }`}
          >
            <div className={styles.infoCol}>
              <div className={styles.metaRow}>
                <span className={styles.bigNum}>{project.number}</span>
                <span>{project.category}</span>
                <span className={styles.statusTag}>{project.status}</span>
              </div>

              <div>
                <h3 className={styles.title}>
                  <Link
                    href={`/work/${project.slug}`}
                    className={styles.titleLink}
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className={styles.subtitle}>{project.subtitle}</p>
              </div>

              <p className={styles.summary}>{project.summary}</p>

              <ul className={styles.keyPoints}>
                {project.keyFocus.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <p className={styles.stackLine}>{project.stack.join(" · ")}</p>

              <div className={styles.actions}>
                <Link
                  href={`/work/${project.slug}`}
                  className={styles.caseBtn}
                >
                  Case study
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.textLink}
                >
                  GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.visualCol}>
              {renderFlagshipVisual(project.visual)}
            </div>
          </article>
        ))}

        {/* 03 IncidentFlow */}
        <article className={styles.featuredBand}>
          <div className={styles.infoCol}>
            <div className={styles.metaRow}>
              <span className={styles.bigNum}>{FEATURED_PROJECT.number}</span>
              <span>{FEATURED_PROJECT.category}</span>
              <span className={styles.statusDeployed}>
                {FEATURED_PROJECT.status}
              </span>
            </div>

            <div>
              <h3 className={styles.featuredTitle}>
                <Link
                  href={`/work/${FEATURED_PROJECT.slug}`}
                  className={styles.titleLink}
                >
                  {FEATURED_PROJECT.title}
                </Link>
              </h3>
              <p className={styles.subtitle}>{FEATURED_PROJECT.subtitle}</p>
            </div>

            <p className={styles.summary}>{FEATURED_PROJECT.summary}</p>

            <p className={styles.stackLine}>
              {FEATURED_PROJECT.stack.join(" · ")}
            </p>

            <div className={styles.actions}>
              <Link
                href={`/work/${FEATURED_PROJECT.slug}`}
                className={styles.caseBtn}
              >
                Case study <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <a
                href={FEATURED_PROJECT.github}
                target="_blank"
                rel="noreferrer"
                className={styles.textLink}
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              {FEATURED_PROJECT.live && (
                <a
                  href={FEATURED_PROJECT.live}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.textLink}
                >
                  Live demo <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
              {FEATURED_PROJECT.apiDocs && (
                <a
                  href={FEATURED_PROJECT.apiDocs}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.textLink}
                >
                  API docs <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className={styles.visualCol}>
            <IncidentFlowVisual />
          </div>
        </article>

        {/* Additional projects */}
        <div className={styles.archiveWrap}>
          <div className={styles.archiveHead}>
            <h3 className={styles.archiveTitle}>More things I’ve built</h3>
          </div>

          <div className={styles.ledger}>
            {ADDITIONAL_PROJECTS.map((project) => (
              <article key={project.slug} className={styles.ledgerRow}>
                <span className={styles.ledgerNum}>{project.number}</span>

                <div>
                  <Link
                    href={`/work/${project.slug}`}
                    className={styles.ledgerName}
                  >
                    {project.title}
                  </Link>
                  <span className={styles.ledgerCat}>{project.category}</span>
                </div>

                <div className={styles.ledgerDescWrap}>
                  <p className={styles.ledgerDesc}>{project.summary}</p>
                  <span className={styles.ledgerMeta}>
                    {project.stack.join(" · ")}
                    {project.slug === "screen-recapture-detector"
                      ? " | 86.21% best val, 78.87% eval (142 images)"
                      : ""}
                  </span>
                </div>

                <div className={styles.ledgerLinks}>
                  <Link
                    href={`/work/${project.slug}`}
                    className={styles.textLink}
                  >
                    Details <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.textLink}
                  >
                    Code <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.textLink}
                    >
                      Live <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
