import { EXPERIENCE } from "@/data/site";
import styles from "./Sections.module.css";

export default function ExperienceSection() {
  return (
    <section
      className={styles.experienceBand}
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <span className="eyebrow">Experience</span>
        <h2 className={styles.sectionTitle} id="experience-heading">
          Where I contribute.
        </h2>

        <div className={styles.timeline}>
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className={styles.timelineRow}
            >
              <span className={styles.period}>{item.period}</span>
              <div>
                <h3 className={styles.roleTitle}>{item.role}</h3>
                <p className={styles.company}>{item.company}</p>
                <p className={styles.roleSummary}>{item.summary}</p>
              </div>
              <span className={styles.domainTag}>{item.domain}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
