"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Briefcase,
  Code2,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { profile } from "../../data/profile";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <p className="eyebrow">07 / Contact</p>

        <h2>Let&apos;s build something meaningful.</h2>

        <p>
          Open to full-time opportunities, research
          collaborations and industrial problem-solving
          across Operations Research, Machine Learning
          and Applied AI.
        </p>

        <div className="contact-email-panel">
          <div className="contact-email-details">
            <Mail size={22} aria-hidden="true" />

            <div>
              <small>Email me directly</small>
              <a href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            className="contact-copy-button"
            onClick={copyEmail}
            aria-label="Copy email address"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <span className="contact-feedback" role="status">
          {copied && "Email address copied."}
          {copyError && "Please select and copy the email manually."}
        </span>

        <div className="contact-actions">
          <a
            href={`mailto:${profile.email}`}
            className="contact-action contact-action-primary"
          >
            <Mail size={18} />
            Send an email
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action"
          >
            <Briefcase size={18} />
            LinkedIn
            <ArrowUpRight size={15} />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action"
          >
            <Code2 size={18} />
            GitHub
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Abhishek Kumar</span>
          <span>Built with Next.js</span>
          <Link href="/#home">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
