import Link from "next/link";
import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <p className="eyebrow">06 / Contact</p>

        <h2>Let&apos;s build something meaningful.</h2>

        <p>
          Open to professional opportunities, research
          collaborations and discussions around machine
          learning, optimization and applied AI.
        </p>

        <div className="footer-links">
          {profile.email && (
            <a href={`mailto:${profile.email}`}>Email</a>
          )}

          {profile.linkedin && (
            <a href={profile.linkedin}>LinkedIn</a>
          )}

          {profile.github && (
            <a href={profile.github}>GitHub</a>
          )}

          <Link href="/#home">Back to top ↑</Link>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Abhishek Kumar</span>
          <span>Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
