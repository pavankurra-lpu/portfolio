import { ShieldAlert, MapPin, Wallet, Stethoscope, FileText, FlaskConical, Sparkles, Crown, Lock } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectMockupProps {
  project: ProjectCaseStudy;
}

export function ProjectMockup({ project }: ProjectMockupProps) {
  return (
    <div className="rounded-xl bg-[#090B11] border border-white/10 overflow-hidden shadow-2xl">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#121520] border-b border-white/8">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </div>
        <div className="px-3 py-0.5 rounded-md bg-[#090B11] border border-white/8 text-[10px] font-mono text-[#9499A8] truncate max-w-[220px] sm:max-w-[280px]">
          {project.liveUrl.replace(/^https?:\/\//, '')}
        </div>
        <div className="w-8" />
      </div>

      {/* Screen Preview */}
      <div className="p-4 sm:p-5 min-h-[230px] flex flex-col justify-between bg-[#07090E]">
        {project.mockupType === 'snhop' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/8">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 font-mono text-[10px] border border-blue-500/25">
                  HIGHWAY SIMULATION
                </span>
                <span className="text-[11px] font-semibold text-white">SNHOP Gateway</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                CONNECTED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-lg bg-[#111522] border border-white/8 space-y-1.5">
                <div className="flex items-center gap-1.5 text-blue-400 text-[11px] font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Traveller Portal</span>
                </div>
                <p className="text-[10px] text-[#9499A8]">Route planning, toll plaza estimator &amp; journey tracking</p>
              </div>
              <div className="p-3 rounded-lg bg-[#111522] border border-white/8 space-y-1.5">
                <div className="flex items-center gap-1.5 text-violet-400 text-[11px] font-medium">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Operations Control</span>
                </div>
                <p className="text-[10px] text-[#9499A8]">Admin monitoring, highway alerts &amp; SOS dispatch</p>
              </div>
            </div>

            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-blue-500/8 border border-blue-500/20 text-[10px] font-mono text-blue-300">
              <span className="flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5" /> FASTag Wallet Simulator
              </span>
              <span>Interactive Map Ready</span>
            </div>
          </div>
        )}

        {project.mockupType === 'ayuva' && (
          <div className="space-y-3 rounded-lg bg-gradient-to-br from-[#0F2426] to-[#0A1418] p-3.5 border border-teal-500/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-teal-300 tracking-wide">AYUVA Health</span>
              <span className="px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 text-[10px] font-mono">
                OPD &amp; Records
              </span>
            </div>
            <p className="text-sm font-display font-semibold text-white">
              Your Health, One Step Ahead.
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded-md bg-white/5 border border-white/8 text-[10px] text-[#D1D5DB] flex flex-col gap-1">
                <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
                <span>OPD Workflows</span>
              </div>
              <div className="p-2 rounded-md bg-white/5 border border-white/8 text-[10px] text-[#D1D5DB] flex flex-col gap-1">
                <FileText className="w-3.5 h-3.5 text-teal-400" />
                <span>Unified Records</span>
              </div>
              <div className="p-2 rounded-md bg-white/5 border border-white/8 text-[10px] text-[#D1D5DB] flex flex-col gap-1">
                <FlaskConical className="w-3.5 h-3.5 text-teal-400" />
                <span>Follow-ups</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-teal-200/70">
              <span>Patient &bull; Staff &amp; Doctors</span>
              <span className="px-2 py-0.5 rounded bg-teal-500 text-slate-950 font-semibold">Sign In</span>
            </div>
          </div>
        )}

        {project.mockupType === 'ekadanta' && (
          <div className="space-y-3 rounded-lg bg-gradient-to-br from-[#1C1810] to-[#0E0D0A] p-3.5 border border-amber-500/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-semibold text-amber-300">
                Ekadanta Digital Solutions
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-mono">
                Growth &amp; GEO
              </span>
            </div>
            <p className="text-sm font-display font-semibold text-white leading-snug">
              Digital Solutions &amp; Performance Marketing Architecture
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['SEO & GEO', 'Meta & Google Ads', 'Web Dev', 'WhatsApp Automation', 'Brand Systems'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-white/5 border border-amber-500/20 text-[10px] text-amber-100/80"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-500 text-slate-950 text-[10px] font-semibold">
                <Sparkles className="w-3 h-3" /> Free Marketing Plan
              </span>
              <span className="text-[10px] font-mono text-amber-200/60">Conversion-focused UI</span>
            </div>
          </div>
        )}

        {project.mockupType === 'aurahr' && (
          <div className="space-y-3 rounded-lg bg-gradient-to-br from-[#0F1322] to-[#090B14] p-3.5 border border-violet-500/25">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-display font-semibold text-white">AuraHR</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-mono">
                In Progress
              </span>
            </div>
            <div className="p-3 rounded-lg bg-[#14182B] border border-white/8 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#9499A8]">
                <span>Internal Management Portal</span>
                <Lock className="w-3 h-3 text-violet-400" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-3/4 rounded bg-white/10" />
                <div className="h-2 w-1/2 rounded bg-white/10" />
              </div>
              <div className="pt-1 flex items-center justify-between text-[10px]">
                <span className="text-[#9499A8]">Admin &amp; Employee Roles</span>
                <span className="px-2 py-0.5 rounded bg-amber-400/90 text-slate-950 font-semibold">
                  Prototype
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
