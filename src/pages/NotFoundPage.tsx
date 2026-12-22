import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { StrataWipe } from '@/components/StrataWipe';
import { ChipStage } from '@/components/three/ChipStage';

export function NotFoundPage() {
  return (
    <StrataWipe
      title="Page Not Found — Kurra Pavan"
      description="The requested page could not be found."
    >
      <section className="min-h-[75vh] flex items-center py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl w-full grid grid-cols-12 gap-y-10 lg:gap-x-10 items-center contour-backdrop">
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-semibold text-[var(--ochre)]"
            >
              404 — Off the core map
            </motion.p>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)] leading-[1.02]">
              This layer hasn&apos;t been mapped yet
            </h1>
            <p className="text-lg text-[var(--stone)] max-w-[50ch] leading-relaxed">
              The route you followed does not exist. Head back to the home trailer or explore the
              full project archive.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-sm font-semibold transition-colors"
              >
                <span>Back to home</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/work"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-[var(--rule)] hover:border-[var(--ink)] text-sm font-medium text-[var(--ink)] transition-colors"
              >
                <span>Browse work</span>
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex justify-center">
            <ChipStage mode="lost" label="Chip is looking for this route" className="w-60 h-60" />
          </div>
        </div>
      </section>
    </StrataWipe>
  );
}
