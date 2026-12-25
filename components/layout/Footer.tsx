import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Code2,
  BriefcaseBusiness,
  ArrowUp,
} from "lucide-react";

import { profile } from "../../data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer
      id="contact"
      className={styles.footer}
    >
      <div className={styles.container}>
        <h2>Let&apos;s connect.</h2>

        <p className={styles.description}>
          Open to full-time opportunities,
          research collaborations and industrial
          problem-solving across machine learning,
          optimization and applied AI.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className={styles.email}
        >
          {profile.email}
          <ArrowUpRight
            size={15}
            aria-hidden="true"
          />
        </a>

        <div className={styles.links}>
          <a href={`mailto:${profile.email}`}>
            <Mail size={16} aria-hidden="true" />
            Email
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BriefcaseBusiness size={16} aria-hidden="true" />
            LinkedIn
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={16} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.bottom}>
          <span>
            © 2026 {profile.name}
          </span>

          <Link href="/#home">
            Back to home
            <ArrowUp size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
