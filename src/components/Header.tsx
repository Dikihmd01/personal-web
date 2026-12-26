import { Moon, Sun } from 'lucide-react';

interface HeaderProps {
  name: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ name, isDark, onToggleTheme }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-20 backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 86%, transparent)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-[680px] items-center justify-between px-6 py-4 sm:px-8">
        <a
          href="#top"
          className="text-[14px] font-medium tracking-[-0.015em] transition-opacity hover:opacity-75"
          style={{ color: 'var(--ink)' }}
        >
          {name}
        </a>

        <div className="flex items-center gap-5 sm:gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[13px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="btn-surface flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {isDark ? <Sun size={14} strokeWidth={1.75} /> : <Moon size={14} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  );
}
