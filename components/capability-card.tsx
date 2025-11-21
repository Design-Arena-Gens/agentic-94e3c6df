type CapabilityCardProps = {
  title: string;
  description: string;
  tags: string[];
  impact: string;
};

export function CapabilityCard({
  title,
  description,
  tags,
  impact
}: CapabilityCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand hover:bg-white/10 hover:shadow-card">
      <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-brand-dark/20 opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative z-10 flex flex-col gap-4">
        <header>
          <h3 className="text-xl font-semibold tracking-tight text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm text-slate-300">{description}</p>
        </header>
        <dl className="flex flex-col gap-2 text-sm text-slate-300">
          <div>
            <dt className="font-semibold uppercase tracking-[0.2em] text-xs text-slate-400">
              Key Skills
            </dt>
            <dd className="mt-1 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-[0.2em] text-xs text-slate-400">
              Why it matters
            </dt>
            <dd className="mt-1 text-sm text-slate-200">{impact}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
