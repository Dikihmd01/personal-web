import { ArrowUpRight } from 'lucide-react';
import type { ExperienceItem } from '../data/profile';

interface ExperienceProps {
  items: ExperienceItem[];
  linkedinUrl: string;
}

export function Experience({ items, linkedinUrl }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 py-12"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="mb-7 flex items-baseline justify-between">
        <h2
          className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.08em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          Experience
        </h2>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link inline-flex items-center gap-1 text-[12.5px]"
        >
          <span>LinkedIn</span>
          <ArrowUpRight size={13} strokeWidth={1.75} />
        </a>
      </div>

      <ol className="space-y-8">
        {items.map((item) => (
          <li
            key={`${item.period}-${item.role}-${item.organization}`}
            className="grid grid-cols-1 gap-y-1 sm:grid-cols-[156px_1fr] sm:gap-x-6"
          >
            <div
              className="font-mono-tech pt-0.5 text-[12px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {item.period}
            </div>

            <div>
              <h3
                className="text-[15px] font-medium tracking-[-0.015em]"
                style={{ color: 'var(--ink)' }}
              >
                {item.role}
              </h3>
              <p className="mt-0.5 text-[13.5px]" style={{ color: 'var(--ink-secondary)' }}>
                {item.organizationUrl ? (
                  <a
                    href={item.organizationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-current/30 underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    {item.organization}
                  </a>
                ) : (
                  item.organization
                )}
              </p>

              {item.summary && (
                <p
                  className="mt-2 text-[14px] leading-[1.65]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.summary}
                </p>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul
                  className="mt-2.5 space-y-1.5 text-[14px] leading-[1.65]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--ink-muted)' }}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
