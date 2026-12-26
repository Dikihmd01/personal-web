import type { StackGroup } from '../data/profile';

interface StackProps {
  groups: StackGroup[];
}

export function Stack({ groups }: StackProps) {
  return (
    <section
      id="stack"
      className="scroll-mt-20 py-12"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <h2
        className="font-mono-tech mb-7 text-[11.5px] font-medium uppercase tracking-[0.08em]"
        style={{ color: 'var(--ink-muted)' }}
      >
        Stack &amp; Focus
      </h2>

      <dl className="space-y-4">
        {groups.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-y-1 sm:grid-cols-[156px_1fr] sm:gap-x-6"
          >
            <dt
              className="font-mono-tech text-[12px] pt-0.5"
              style={{ color: 'var(--ink-muted)' }}
            >
              {group.category}
            </dt>
            <dd
              className="text-[14.5px] leading-[1.65]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {group.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
