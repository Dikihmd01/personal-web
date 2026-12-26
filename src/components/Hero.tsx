import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { ProfileData } from '../data/profile';

interface HeroProps {
  profile: ProfileData;
}

function getJakartaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Hero({ profile }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>(() => getJakartaTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(getJakartaTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const linkedin = profile.socials.find((s) => s.label === 'LinkedIn');
  const github = profile.socials.find((s) => s.label === 'GitHub');

  return (
    <section id="top" className="pt-14 pb-12 sm:pt-20 sm:pb-14">
      <div className="flex items-center gap-4">
        <img
          src={profile.avatar}
          alt={profile.name}
          width={52}
          height={52}
          className="h-[52px] w-[52px] rounded-full object-cover"
          style={{ border: '1px solid var(--border)' }}
        />
        <div>
          <h1
            className="text-[20px] font-semibold tracking-[-0.025em] leading-snug"
            style={{ color: 'var(--ink)' }}
          >
            {profile.name}
          </h1>
          <p
            className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[13.5px]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <span>{profile.role}</span>
            <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
              ·
            </span>
            <span>{profile.location}</span>
            {localTime && (
              <>
                <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                  ·
                </span>
                <span
                  className="font-mono-tech text-[12px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {localTime} WIB
                </span>
              </>
            )}
          </p>
        </div>
      </div>

      <p
        className="mt-9 text-[23px] font-medium leading-[1.35] tracking-[-0.028em] sm:text-[27px]"
        style={{ color: 'var(--ink)' }}
      >
        {profile.headline}
      </p>

      <div
        className="mt-5 space-y-3.5 text-[15px] leading-[1.72]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-[13.5px] font-medium"
        >
          {copied ? (
            <>
              <Check size={14} strokeWidth={2} />
              <span>Email copied</span>
            </>
          ) : (
            <>
              <Copy size={13.5} strokeWidth={1.85} />
              <span>Copy email</span>
            </>
          )}
        </button>

        {linkedin && (
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-surface inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-medium"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={14} strokeWidth={1.75} style={{ color: 'var(--ink-muted)' }} />
          </a>
        )}

        {github && (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-surface inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-medium"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} strokeWidth={1.75} style={{ color: 'var(--ink-muted)' }} />
          </a>
        )}
      </div>

      <div
        className="mt-6 inline-flex items-center gap-2 text-[12.5px]"
        style={{ color: 'var(--ink-muted)' }}
      >
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: 'var(--accent-dot)' }}
          aria-hidden="true"
        />
        <span>{profile.availability}</span>
      </div>
    </section>
  );
}
