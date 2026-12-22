import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { MagneticButton } from '@/components/MagneticButton';
import { GithubIcon, LinkedinIcon } from '@/components/SocialIcons';
import { useSupports3D } from '@/utils/deviceCapability';

export function ContactSection() {
  const supports3D = useSupports3D();
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Lightweight scoped Splash Canvas active only inside Contact on desktop
  useEffect(() => {
    if (!supports3D || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drops: { x: number; y: number; r: number; a: number }[] = [];
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      drops.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 6,
        a: 0.45,
      });
    };

    const parent = canvas.parentElement;
    parent?.addEventListener('mousemove', onMove);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.r += 1.6;
        d.a -= 0.014;
        if (d.a <= 0) {
          drops.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(143, 211, 255, ${d.a})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('mousemove', onMove);
    };
  }, [supports3D]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section
      data-hide-cursor="true"
      className="relative bg-[#101624] text-[#F3F5FA] py-28 px-4 sm:px-8 overflow-hidden"
    >
      {/* Background Beams SVG */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 1200 600"
        fill="none"
      >
        <path d="M100 600 L420 0" stroke="#8FD3FF" strokeWidth="1" />
        <path d="M400 600 L720 0" stroke="#FFB224" strokeWidth="1" />
        <path d="M800 600 L1080 0" stroke="#8FD3FF" strokeWidth="1" />
      </svg>

      {/* Scoped Splash Cursor Canvas */}
      {supports3D && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold leading-tight">
            Let&apos;s build something together
          </h2>
          <p className="text-base sm:text-lg text-[#8E97AD] max-w-xl leading-relaxed">
            Open to software development roles, internships, and client web projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#FFB224] hover:bg-[#F3F5FA] text-[#05070D] text-sm font-semibold transition-colors"
            >
              <span>Email me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#05070D] border border-[#D9DEE8]/20 hover:border-[#8FD3FF] text-[#F3F5FA] text-sm font-medium transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#FFB224]" />
                  <span>{PERSONAL_INFO.email}</span>
                </>
              )}
            </button>
          </MagneticButton>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-4">
          <MagneticButton>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#D9DEE8] hover:text-[#FFB224] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#D9DEE8] hover:text-[#FFB224] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
