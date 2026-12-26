import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/profile';

interface ProjectsProps {
  projects: ProjectItem[];
  githubUrl: string;
}

export function Projects({ projects, githubUrl }: ProjectsProps) {
  return (
    <section
      id="work"
      className="scroll-mt-20 py-12"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="mb-5 flex items-baseline justify-between">
        <h2
          className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.08em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          Selected Work
        </h2>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link inline-flex items-center gap-1 text-[12.5px]"
        >
          <span>All repositories</span>
          <ArrowUpRight size={13} strokeWidth={1.75} />
        </a>
      </div>

      <div>
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="row-interactive group -mx-3 rounded-xl px-3 py-4"
            style={{
              borderBottom:
                index < projects.length - 1
                  ? '1px solid var(--border-subtle)'
                  : 'none',
            }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[15px] font-medium tracking-[-0.015em] transition-opacity hover:opacity-75"
                  style={{ color: 'var(--ink)' }}
                >
                  <span>{project.name}</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    className="opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech rounded px-1.5 py-0.5 text-[11px] transition-opacity hover:opacity-75"
                    style={{
                      color: 'var(--ink-secondary)',
                      backgroundColor: 'var(--surface-hover)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    Live
                  </a>
                )}
              </div>

              <span
                className="font-mono-tech shrink-0 text-[12px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {project.year}
              </span>
            </div>

            <p
              className="mt-1.5 text-[14px] leading-[1.65]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {project.summary}
            </p>

            <p
              className="font-mono-tech mt-2.5 text-[11.5px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {project.stack.join(' · ')}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
