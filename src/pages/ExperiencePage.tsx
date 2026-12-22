import { CERTIFICATIONS, TIMELINE_ENTRIES } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';

export function ExperiencePage() {
  return (
    <StrataWipe
      title="Experience & Certificates — Kurra Pavan"
      description="Experience, summer training, education, NSS volunteering, and certifications of Kurra Pavan."
    >
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="space-y-3 border-b border-[var(--rule)] pb-8">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
              Experience &amp; Education
            </h1>
            <p className="text-base text-[var(--stone)] max-w-[60ch]">
              Internships, Lovely Infotech summer training, academic studies, and volunteering.
            </p>
          </div>

          <div className="relative pl-6 border-l-2 border-[var(--ochre)] space-y-10">
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div key={`${entry.title}-${idx}`} className="relative space-y-1.5">
                <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[var(--ochre)]" />
                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--stone)]">
                  <span className="font-semibold text-[var(--ochre)]">{entry.period}</span>
                  <span>• {entry.type}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {entry.title}
                </h2>
                <p className="text-sm font-medium text-[var(--ink)]/85">{entry.org}</p>
                <p className="text-base text-[var(--stone)] max-w-[64ch] leading-relaxed">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-6 border-t border-[var(--rule)] pt-12">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              Certifications
            </h2>
            <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="font-medium text-[var(--ink)]">{c.title}</span>
                  <span className="text-sm text-[var(--stone)]">
                    {c.issuer} • {c.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StrataWipe>
  );
}
