import { lazy, Suspense, useState } from 'react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { HeroSection } from '../sections/HeroSection';
import { WorkSection } from '../sections/WorkSection';
import { AboutSection } from '../sections/AboutSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ContactSection } from '../sections/ContactSection';

const CaseStudyModal = lazy(() =>
  import('../components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const LivePreviewModal = lazy(() =>
  import('../components/LivePreviewModal').then((m) => ({ default: m.LivePreviewModal }))
);

export function HomePage() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [livePreviewProject, setLivePreviewProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <>
      <HeroSection />
      <WorkSection onSelectProject={setSelectedCaseStudy} />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />

      {selectedCaseStudy && (
        <Suspense fallback={null}>
          <CaseStudyModal
            project={selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
            onOpenLive={(p) => {
              setSelectedCaseStudy(null);
              setLivePreviewProject(p);
            }}
          />
        </Suspense>
      )}

      {livePreviewProject && (
        <Suspense fallback={null}>
          <LivePreviewModal
            project={livePreviewProject}
            onClose={() => setLivePreviewProject(null)}
          />
        </Suspense>
      )}
    </>
  );
}
