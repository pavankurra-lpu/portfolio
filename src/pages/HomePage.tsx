import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
import {
  CERTIFICATIONS,
  CLIENT_PROJECTS,
  EDUCATION_TIMELINE,
  EXPERIENCE_ITEM,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
  ProjectCaseStudy,
  SKILLS_GROUPED,
} from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const CaseStudyModal = lazy(() =>
  import('../components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const LivePreviewModal = lazy(() =>
  import('../components/LivePreviewModal').then((m) => ({ default: m.LivePreviewModal }))
);

export function HomePage() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [livePreviewProject, setLivePreviewProject] = useState<ProjectCaseStudy | null>(null);
  const [copied, setCopied] = useState(false);

  const mahi = CLIENT_PROJECTS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <>
      {/* 1. HERO */}
      <section id="top" className="bg-[#F7F5F0] text-[#141413] pt-14 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0.99, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#5E5C56]">
              <span className="w-2 h-2 rounded-full bg-[#C84B31]" />
              <span>Kurra Pavan — Software Developer &amp; Computer Science Student</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] text-[#141413]">
              Building practical software and thoughtful web experiences.
            </h1>

            <p className="text-base sm:text-lg text-[#5E5C56] max-w-xl leading-relaxed">
              I&apos;m a B.Tech Computer Science student at Lovely Professional University
              (2023–2027), focused on crafting clean interfaces, client storefronts, and reliable
              web applications that solve everyday problems.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#work"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#141413] hover:bg-[#C84B31] text-[#F7F5F0] text-sm font-medium transition-colors"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full border border-[#141413]/20 hover:border-[#141413] text-[#141413] text-sm font-medium transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Refined editorial visual preview */}
          <motion.div
            initial={{ opacity: 0.99, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <button
              type="button"
              onClick={() => setSelectedCaseStudy(mahi)}
              className="w-full text-left group block space-y-3"
            >
              <div className="overflow-hidden rounded-2xl border border-[#141413]/10 bg-[#ECE8DF] aspect-[4/3]">
                <img
                  src={mahi.desktopImage}
                  alt={mahi.title}
                  loading="eager"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#5E5C56]">
                <span>Latest Client Work — {mahi.title}</span>
                <span className="inline-flex items-center gap-1 text-[#141413] font-medium group-hover:text-[#C84B31] transition-colors">
                  Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. SELECTED WORK (Deep Charcoal Editorial Gallery) */}
      <section id="work" className="bg-[#141413] text-[#F7F5F0] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl font-bold">Selected Work</h2>
              <p className="text-sm sm:text-base text-[#A5A29B] max-w-xl">
                Client storefronts and personal web applications built with real deployments.
              </p>
            </div>
            <span className="text-xs text-[#A5A29B]">Click any project to read the case study</span>
          </div>

          {/* Client Work: MAHI Sarees and Dresses */}
          <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-white/10">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(mahi)}
                className="w-full text-left group block overflow-hidden rounded-2xl bg-[#1E1E1C] aspect-[16/10]"
              >
                <img
                  src={mahi.desktopImage}
                  alt={mahi.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#C84B31] text-white font-medium">
                  Client Work
                </span>
                <span className="text-[#A5A29B]">{mahi.status}</span>
                <span className="text-[#A5A29B]">• {mahi.location}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                {mahi.title}
              </h3>

              <p className="text-sm sm:text-base text-[#A5A29B] leading-relaxed">
                {mahi.intro}
              </p>

              <p className="text-xs text-[#F7F5F0]/85">
                <span className="text-[#C84B31] font-medium">My contribution:</span> {mahi.role}
              </p>

              <div className="flex flex-wrap gap-2">
                {mahi.techStack.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white/6 text-xs text-[#D6D3CC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(mahi)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#F7F5F0] hover:bg-[#C84B31] text-[#141413] hover:text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={mahi.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/20 hover:border-white text-xs sm:text-sm text-[#F7F5F0] transition-colors"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>

          {/* Personal Projects Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {PERSONAL_PROJECTS.map((project) => (
              <article key={project.slug} className="space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(project)}
                    className="w-full text-left group block overflow-hidden rounded-2xl bg-[#1E1E1C] aspect-[16/10]"
                  >
                    <img
                      src={project.desktopImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A5A29B]">
                    <span>{project.category}</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F7F5F0]">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#A5A29B] leading-relaxed">{project.intro}</p>

                  <p className="text-xs text-[#F7F5F0]/80">
                    <span className="text-[#C84B31] font-medium">Contribution:</span> Concept,
                    interface design &amp; frontend implementation
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/6 text-xs text-[#D6D3CC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(project)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-white/10 hover:bg-[#C84B31] text-[#F7F5F0] text-xs font-medium transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/15 hover:border-white text-xs text-[#F7F5F0] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white text-[#A5A29B] hover:text-white transition-colors ml-auto"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME */}
      <section id="about" className="bg-[#F7F5F0] text-[#141413] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              About Me
            </h2>
            <p className="text-base text-[#5E5C56] leading-relaxed">
              Practical engineering grounded in Computer Science fundamentals.
            </p>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-[#141413]/20 hover:border-[#141413] text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#5E5C56] leading-relaxed">
            <p>
              I&apos;m <strong className="text-[#141413] font-medium">Kurra Pavan</strong>, pursuing
              a B.Tech in Computer Science and Engineering at{' '}
              <strong className="text-[#141413] font-medium">
                Lovely Professional University (2023–2027)
              </strong>
              . I enjoy turning operational and business requirements into clean, responsive web
              applications.
            </p>
            <p>
              My project work spans a live boutique e-commerce platform for{' '}
              <strong className="text-[#141413] font-medium">MAHI Sarees and Dresses</strong>, a
              unified national highway operations simulation (SNHOP), a centralized hospital
              outpatient records portal (AYUVA Health), and business web experiences.
            </p>
            <p>
              My approach prioritizes clarity, maintainable code, and real usability—aiming to join
              a software engineering team where I can contribute to production web applications and
              keep growing as a developer.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SKILLS AND TECHNOLOGIES (Editorial Structured Rows) */}
      <section id="skills" className="bg-[#ECE8DF] text-[#141413] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Skills &amp; Technologies
            </h2>
            <p className="text-sm sm:text-base text-[#5E5C56]">
              Technologies and tools used across my coursework, client builds, and personal
              projects.
            </p>
          </div>

          <div className="divide-y divide-[#141413]/12 border-t border-b border-[#141413]/12">
            {SKILLS_GROUPED.map((group) => (
              <div
                key={group.category}
                className="py-5 grid md:grid-cols-12 gap-4 items-baseline"
              >
                <h3 className="md:col-span-4 font-display text-base sm:text-lg font-semibold text-[#141413]">
                  {group.category}
                </h3>
                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full bg-[#F7F5F0] text-xs sm:text-sm font-medium text-[#141413]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE / JOURNEY */}
      <section id="experience" className="bg-[#F7F5F0] text-[#141413] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Experience &amp; Education
          </h2>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Experience */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xs font-semibold text-[#C84B31]">Work Experience</h3>
              <div className="space-y-4 border-l-2 border-[#C84B31] pl-6">
                <div className="space-y-2">
                  <p className="text-xs text-[#5E5C56]">{EXPERIENCE_ITEM.period}</p>
                  <h4 className="font-display text-xl font-bold">{EXPERIENCE_ITEM.role}</h4>
                  <p className="text-sm font-medium text-[#141413]">{EXPERIENCE_ITEM.company}</p>
                  <p className="text-sm text-[#5E5C56] leading-relaxed">
                    {EXPERIENCE_ITEM.summary}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-sm text-[#5E5C56]">
                    {EXPERIENCE_ITEM.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 space-y-4">
                <h3 className="text-xs font-semibold text-[#C84B31]">Certifications</h3>
                <ul className="space-y-2.5 text-sm text-[#5E5C56]">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title} className="flex items-baseline justify-between gap-4">
                      <span className="text-[#141413] font-medium">{c.title}</span>
                      <span className="text-xs shrink-0">{c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Education */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xs font-semibold text-[#C84B31]">Education</h3>
              <div className="space-y-8 border-l-2 border-[#141413]/15 pl-6">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div key={edu.degree} className="space-y-1">
                    <p className="text-xs text-[#5E5C56]">{edu.period}</p>
                    <h4 className="font-display text-lg font-bold text-[#141413]">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-medium text-[#141413]/80">{edu.institution}</p>
                    <p className="text-sm text-[#5E5C56] leading-relaxed">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT */}
      <section id="contact" className="bg-[#ECE8DF] text-[#141413] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Have an idea? Let&apos;s build something meaningful together.
            </h2>
            <p className="text-base text-[#5E5C56] max-w-lg leading-relaxed">
              Open to software development roles, internships, and client web projects. Feel free to
              reach out directly.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#141413] hover:bg-[#C84B31] text-[#F7F5F0] text-sm font-medium transition-colors"
              >
                <span>Email Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#F7F5F0] hover:bg-[#141413] text-[#141413] hover:text-[#F7F5F0] text-sm font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[#141413] hover:text-[#C84B31] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[#141413] hover:text-[#C84B31] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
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
