import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';

export function AboutPage() {
  return (
    <StrataWipe title="About — Kurra Pavan" description={PERSONAL_INFO.description}>
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-10 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
              About
            </h1>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download resume</span>
            </a>
          </div>

          <div className="col-span-12 lg:col-span-7 space-y-6 text-lg text-[var(--stone)] max-w-[64ch] leading-relaxed">
            <p>
              I am <strong className="text-[var(--ink)] font-medium">Kurra Pavan</strong>, a
              B.Tech Computer Science and Engineering student at{' '}
              <strong className="text-[var(--ink)] font-medium">
                Lovely Professional University (2023–2027)
              </strong>
              .
            </p>
            <p>
              I focus on building practical digital products—from client storefronts like MAHI
              Sarees and Dresses and Ekadanta Digital Solutions to simulations like SNHOP, hospital
              outpatient workflows, machine learning classification pipelines, and Arduino sensor
              systems.
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <Link
                to="/skills"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors"
              >
                <span>Skills index</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/experience"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
              >
                <span>Experience &amp; certificates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </StrataWipe>
  );
}
