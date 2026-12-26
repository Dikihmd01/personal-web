import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Stack } from './components/Stack';
import { Contact } from './components/Contact';
import { profile } from './data/profile';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  const linkedinUrl =
    profile.socials.find((s) => s.label === 'LinkedIn')?.href ??
    'https://www.linkedin.com/in/dikihamdani/';
  const githubUrl =
    profile.socials.find((s) => s.label === 'GitHub')?.href ??
    'https://github.com/Dikihmd01';

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:px-3 focus:py-1.5 focus:text-xs"
        style={{ backgroundColor: 'var(--btn-bg)', color: 'var(--btn-ink)' }}
      >
        Skip to content
      </a>

      <Header
        name={profile.name}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main id="main-content" className="mx-auto max-w-[680px] px-6 sm:px-8">
        <Hero profile={profile} />
        <Projects projects={profile.projects} githubUrl={githubUrl} />
        <Experience items={profile.experience} linkedinUrl={linkedinUrl} />
        <Stack groups={profile.stack} />
        <Contact profile={profile} />
      </main>
    </div>
  );
}

export default App;
