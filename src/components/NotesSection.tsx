import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ENGINEERING_NOTES } from "@/data/site";
import styles from "./Sections.module.css";

export default function NotesSection() {
  return (
    <section
      className={styles.notesBand}
      id="notes"
      aria-labelledby="notes-heading"
    >
      <div className="container">
        <span className="eyebrow">Working Notes</span>
        <h2 className={styles.sectionTitle} id="notes-heading">
          Things I’m figuring out.
        </h2>

        <div className={styles.notesList}>
          {ENGINEERING_NOTES.map((note) => (
            <article key={note.title} className={styles.noteRow}>
              <span className={styles.noteTopic}>{note.topic}</span>
              <div>
                <h3 className={styles.noteTitle}>{note.title}</h3>
                <p className={styles.noteSummary}>{note.summary}</p>
              </div>
              <Link href={note.href} className={styles.noteAction}>
                {note.linkLabel} <ArrowRight size={13} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
