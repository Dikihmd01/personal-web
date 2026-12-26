import { ArrowUpRight, Mail } from 'lucide-react';
import type { ProfileData } from '../data/profile';

interface ContactProps {
  profile: ProfileData;
}

export function Contact({ profile }: ContactProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="scroll-mt-20 pt-12 pb-16"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <h2
        className="font-mono-tech mb-5 text-[11.5px] font-medium uppercase tracking-[0.08em]"
        style={{ color: 'var(--ink-muted)' }}
      >
        Contact
      </h2>

      <p
        className="max-w-[52ch] text-[15px] leading-[1.7]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        Interested in working together on backend systems, APIs, or web products?
        The fastest way to reach me is by email or LinkedIn.
      </p>

      <div className="mt-5">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 text-[15px] font-medium underline decoration-current/30 underline-offset-4 transition-opacity hover:opacity-75"
          style={{ color: 'var(--ink)' }}
        >
          <Mail size={15} strokeWidth={1.75} style={{ color: 'var(--ink-muted)' }} />
          <span>{profile.email}</span>
        </a>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
        {profile.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-col transition-opacity hover:opacity-75"
            >
              <span
                className="inline-flex items-center gap-1 text-[13.5px] font-medium"
                style={{ color: 'var(--ink)' }}
              >
                {social.label}
                <ArrowUpRight
                  size={12.5}
                  strokeWidth={1.75}
                  style={{ color: 'var(--ink-muted)' }}
                />
              </span>
              <span
                className="font-mono-tech mt-0.5 text-[11.5px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {social.handle}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div
        className="mt-12 flex flex-wrap items-center justify-between gap-2 pt-6 text-[12px]"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          color: 'var(--ink-muted)',
        }}
      >
        <span>© {year} {profile.name}</span>
        <span className="font-mono-tech">{profile.location}</span>
      </div>
    </footer>
  );
}
