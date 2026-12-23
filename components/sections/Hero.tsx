import Image from "next/image";
import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import { existsSync } from "node:fs";
import { join } from "node:path";

import {
  profile,
  credentials,
} from "../../data/profile";

export default function Hero() {
  const portraitPath =
    "/images/profile/abhishek-kumar.jpg";

  const hasPortrait = existsSync(
    join(process.cwd(), "public", portraitPath)
  );

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">
              Mathematics. Data. Intelligence.
            </p>

            <h1>{profile.name}</h1>

            <p className="academic-title">
              {profile.degree}
              <br />
              Indian Institute of Technology Kharagpur
            </p>

            <h2 className="hero-headline">
              {profile.headline}
            </h2>

            <p className="hero-description">
              {profile.description}
            </p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="button button-primary"
              >
                Explore my work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#experience"
                className="button button-secondary"
              >
                Experience
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight size={14} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight size={14} />
              </a>

              <a href={`mailto:${profile.email}`}>
                <Mail size={17} />
                Email
              </a>
            </div>
          </div>

          {hasPortrait ? (
            <div className="portrait-frame">
              <Image
                src={portraitPath}
                alt="Professional portrait of Abhishek Kumar"
                fill
                sizes="(max-width: 700px) 280px, 400px"
                priority
                className="profile-portrait"
              />
            </div>
          ) : (
            <div className="portrait-placeholder">
              <span>AK</span>
              <p>Abhishek Kumar</p>
              <small>IIT Kharagpur</small>
            </div>
          )}
        </div>

        <div className="credentials-grid">
          {credentials.map((item) => (
            <div
              key={item.label}
              className="credential"
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
