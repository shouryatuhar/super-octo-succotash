import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug, ProjectItem } from "@/data/projects";
import SiteNav from "@/components/SiteNav";
import ContactFooter from "@/components/ContactFooter";
import ReprismVisual from "@/components/visuals/ReprismVisual";
import JobloomVisual from "@/components/visuals/JobloomVisual";
import IncidentFlowVisual from "@/components/visuals/IncidentFlowVisual";
import {
  DocIntelVisual,
  HostSentinelVisual,
  ScreenRecaptureVisual,
} from "@/components/visuals/SmallVisuals";
import styles from "./caseStudy.module.css";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: `${project.title} Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title}: ${project.subtitle}`,
      description: project.summary,
      type: "article",
    },
  };
}

function renderVisual(visual: ProjectItem["visual"]) {
  switch (visual) {
    case "reprism":
      return <ReprismVisual />;
    case "jobloom":
      return <JobloomVisual />;
    case "incidentflow":
      return <IncidentFlowVisual />;
    case "hostsentinel":
      return <HostSentinelVisual />;
    case "recapture":
      return <ScreenRecaptureVisual />;
    case "docintel":
      return <DocIntelVisual />;
    default:
      return null;
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <SiteNav isHome={false} />
      <main id="main-content">
        <article className={styles.page}>
          <div className="container">
            <Link href="/#work" className={styles.backLink}>
              <ArrowLeft size={13} aria-hidden="true" />
              Back to selected work
            </Link>

            <header className={styles.hero}>
              <div className={styles.metaBar}>
                <span className={styles.num}>CASE {project.number}</span>
                <span>{project.category}</span>
                <span className={styles.statusBadge}>{project.status}</span>
              </div>

              <h1 className={styles.title}>{project.title}</h1>
              <p className={styles.subtitle}>{project.subtitle}</p>

              <div className={styles.introGrid}>
                <p className={styles.summary}>{project.summary}</p>
                <div className={styles.links}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.primaryLink}
                  >
                    GitHub Repository
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.secondaryLink}
                    >
                      Live Demo
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {project.apiDocs && (
                    <a
                      href={project.apiDocs}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.secondaryLink}
                    >
                      API Docs
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </header>

            {project.specs && project.specs.length > 0 && (
              <div className={styles.specStrip}>
                {project.specs.map((spec) => (
                  <div key={spec.label} className={styles.specCell}>
                    <span className={styles.specLabel}>{spec.label}</span>
                    <span className={styles.specValue}>{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.visualStage}>
              {renderVisual(project.visual)}
            </div>

            {project.sections && project.sections.length > 0 && (
              <div className={styles.storyGrid}>
                {project.sections.map((section) => (
                  <section key={section.id} className={styles.storyRow}>
                    <span className={styles.storyLabel}>{section.label}</span>
                    <div>
                      <h2 className={styles.storyHeading}>{section.heading}</h2>
                      <div className={styles.storyBody}>
                        {section.paragraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                      {section.bullets && (
                        <ul className={styles.bulletList}>
                          {section.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {(project.implemented || project.limitations) && (
              <div className={styles.dualGrid}>
                {project.implemented && (
                  <div>
                    <h2 className={styles.dualTitle}>Currently Implemented</h2>
                    <ul className={styles.dualList}>
                      {project.implemented.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.limitations && (
                  <div>
                    <h2 className={styles.dualTitle}>
                      Scope &amp; Current Limitations
                    </h2>
                    <ul className={styles.dualList}>
                      {project.limitations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className={styles.stackRow}>
              <span className="eyebrow">TECHNOLOGIES</span>
              <span className={styles.stackText}>
                {project.stack.join(" · ")}
              </span>
            </div>
          </div>
        </article>

        <section className={styles.nextBand} aria-label="Next case study">
          <div className="container">
            <span className="eyebrow">
              NEXT CASE STUDY /{" "}
              <span className="eyebrowNum">{nextProject.number}</span>
            </span>
            <Link
              href={`/work/${nextProject.slug}`}
              className={styles.nextLink}
            >
              <span className={styles.nextTitle}>{nextProject.title}</span>
              <span className={styles.nextArrow}>
                Read dossier <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>

        <ContactFooter />
      </main>
    </>
  );
}
