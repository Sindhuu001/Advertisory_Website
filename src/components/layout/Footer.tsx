import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

import { navItems, socialLinks } from "@/data/siteData";

type SocialIconProps = {
  className?: string;
};

function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4H16V5.5c-.2 0-.9-.1-1.8-.1-1.8 0-3 .9-3 3.2v1.8H9v2.8h2.4v7h2.1Z" />
    </svg>
  );
}

function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <rect height="14" rx="4" width="14" x="5" y="5" />
      <circle cx="12" cy="12" r="3.25" />
      <circle cx="16.5" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ className }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M6.6 8.7H3.9V20h2.7V8.7Zm-1.3-4a1.6 1.6 0 1 0 0 3.1 1.6 1.6 0 0 0 0-3.1ZM20 13.1c0-3.2-1.7-4.7-4-4.7-1.8 0-2.6 1-3.1 1.7V8.7h-2.7V20h2.7v-6.3c0-1.7.3-3.3 2.4-3.3s2.1 1.9 2.1 3.4V20H20v-6.9Z" />
    </svg>
  );
}

function YoutubeIcon({ className }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M21.6 8.2a2.7 2.7 0 0 0-1.9-1.9C18 5.8 12 5.8 12 5.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 8.2C2 9.9 2 12 2 12s0 2.1.4 3.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-3.8.4-3.8s0-2.1-.4-3.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
    </svg>
  );
}

const socialIconMap = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  Linkedin: LinkedinIcon,
  Youtube: YoutubeIcon,
};

export function Footer() {
  return (
    <footer className="px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface-soft)] px-6 py-10 shadow-[0_20px_50px_rgba(15,23,42,0.08)] sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--brand-blue))] text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-3xl text-[var(--ink)]">
                  Aurora Heights
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
                  International School
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-8 text-[var(--muted)]">
              Empowering future leaders through quality education, character,
              creativity, and a globally inspired campus experience.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
              Quick Links
            </h3>
            <div className="mt-5 flex flex-col gap-3">
              {navItems.slice(1).map((item) => (
                <Link
                  className="text-sm text-[var(--ink)] transition hover:text-[var(--accent-sky)]"
                  key={item.href}
                  to={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
              Social
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((item) => {
                const Icon =
                  socialIconMap[item.icon as keyof typeof socialIconMap] ??
                  InstagramIcon;

                return (
                  <a
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[var(--accent-sky)]"
                    href={item.href}
                    key={item.label}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-strong)] pt-6 text-sm text-[var(--muted)]">
          (c) 2026 Aurora Heights International School. Crafted for a premium,
          trusted admissions experience.
        </div>
      </div>
    </footer>
  );
}
