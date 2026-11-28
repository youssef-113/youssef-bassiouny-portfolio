import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Terminal,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Command,
  Bot,
  Video,
  X,
  FileText
} from 'lucide-react';
import { HERO_CONTENT, FLAGSHIP_PROJECTS, CERTIFICATES, INTERNSHIPS, EXPERIENCE, SOCIAL_LINKS } from '../constants';
import CredibilityStrip from '../components/CredibilityStrip';
import FlagshipProjectCard from '../components/FlagshipProjectCard';
import CapabilityMatrix from '../components/CapabilityMatrix';

interface HomeProps {
  onOpenWhatsApp?: (projectType?: string) => void;
  onOpenCopilot?: () => void;
  onOpenPalette?: () => void;
}

const HERO_TITLES = [
  "Generative AI Engineer",
  "Full-Stack Systems Builder",
  "RAG & Multi-Agent Architect",
  "Multi-Tenant SaaS Specialist",
];

// Isolated component so typing updates never re-render the entire Home page
const HeroTypedRole: React.FC = React.memo(() => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = HERO_TITLES[currentTitleIndex];
    const typingSpeed = isDeleting ? 45 : 85;
    const pauseTime = isDeleting ? 400 : 2200;

    let pauseTimer: ReturnType<typeof setTimeout> | undefined;
    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === currentTitle) {
        pauseTimer = setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % HERO_TITLES.length);
      } else {
        setCurrentText(
          isDeleting
            ? currentTitle.substring(0, currentText.length - 1)
            : currentTitle.substring(0, currentText.length + 1)
        );
      }
    }, typingSpeed);

    return () => {
      clearTimeout(timeout);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [currentText, isDeleting, currentTitleIndex]);

  return (
    <div className="text-sm sm:text-base font-mono text-[#64748B] mb-5 flex items-center gap-2 min-h-[1.75rem]">
      <Terminal size={16} className="text-[#06B6D4] flex-shrink-0" />
      <span className="text-[#94A3B8]">{currentText}</span>
      <span className="text-[#06B6D4] animate-pulse font-bold">|</span>
    </div>
  );
});

export const Home: React.FC<HomeProps> = ({
  onOpenWhatsApp,
  onOpenCopilot,
  onOpenPalette,
}) => {
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  const handleOpenWhatsApp = (projectType?: string) => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp(projectType);
    } else {
      window.open(HERO_CONTENT.whatsapp_url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="animate-fade-in relative">
      {/* Video Walkthrough Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#0B1120] border border-white/[0.08] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-black/40 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video size={18} className="text-[#06B6D4]" />
                <h4 className="text-sm font-bold text-[#F8FAFC] font-mono">{activeVideo.title} — Walkthrough Demo</h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#F8FAFC]"
                aria-label="Close video player"
              >
                <X size={20} />
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center">
              <video controls autoPlay className="w-full h-full object-contain">
                <source src={activeVideo.url} type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-14 pb-12 lg:pt-28 lg:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single Soft Radial Glow Behind Hero (no expensive CSS blur filter) */}
        <div
          className="pointer-events-none absolute -top-16 right-0 w-[480px] h-[480px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(139, 92, 246, 0.06) 45%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16 relative z-10">
          {/* Left Column: Focused Copy + 1 Primary & 1 Ghost CTA */}
          <div className="w-full lg:w-3/5">
            {/* Compact Live Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-mono border border-emerald-500/30 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span>Open for AI &amp; SaaS Projects</span>
            </div>

            {/* Tight Headline (2 lines max, tracking-tight -0.03em, leading-[1.1]) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F8FAFC] tracking-[-0.03em] leading-[1.1] mb-4">
              {HERO_CONTENT.name}
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                Generative AI &amp; Full-Stack Systems
              </span>
            </h1>

            {/* Dynamic Role Line */}
            <HeroTypedRole />

            {/* Scannable Body Copy (max-w-[65ch], leading-[1.6]) */}
            <p className="text-base sm:text-lg text-[#94A3B8] leading-[1.6] max-w-[65ch] mb-8">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Primary & Ghost CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              {/* 1 Solid Primary CTA */}
              <button
                type="button"
                onClick={() => handleOpenWhatsApp()}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-[#06B6D4] hover:bg-[#22D3EE] text-[#070B14] font-bold text-sm transition-colors duration-200 flex items-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </button>

              {/* 1 Ghost Secondary CTA */}
              <a
                href={HERO_CONTENT.whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-3 rounded-xl bg-transparent hover:bg-emerald-500/10 text-emerald-300 border border-emerald-500/35 font-semibold text-sm transition-colors duration-200 flex items-center gap-2"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                <span>WhatsApp Business</span>
              </a>

              {/* LinkedIn Direct Button */}
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Youssef Bassiouny LinkedIn Profile"
                className="min-h-[44px] px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-blue-500/15 text-[#F8FAFC] hover:text-blue-300 border border-white/[0.08] hover:border-blue-500/40 font-semibold text-sm transition-colors duration-200 flex items-center gap-2"
              >
                <Linkedin size={16} className="text-blue-400" />
                <span>LinkedIn</span>
              </a>

              {/* View CV / Resume Button */}
              <a
                href="/Youssef Bassiony AI Engineer .pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#F8FAFC] border border-white/[0.08] font-semibold text-sm transition-colors duration-200 flex items-center gap-2"
              >
                <FileText size={16} className="text-[#06B6D4]" />
                <span>View CV</span>
              </a>
            </div>

            {/* Clean Utility Links Row */}
            <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-white/[0.06] text-xs font-mono text-[#64748B]">
              <a
                href={HERO_CONTENT.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors duration-150"
              >
                <Github size={14} />
                <span>github.com/youssef-113</span>
              </a>
              <a
                href={`mailto:${HERO_CONTENT.email}`}
                className="min-h-[44px] inline-flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors duration-150"
              >
                <Mail size={14} />
                <span>{HERO_CONTENT.email}</span>
              </a>
              {onOpenCopilot && (
                <button
                  type="button"
                  onClick={onOpenCopilot}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[#22D3EE] hover:text-[#F8FAFC] transition-colors duration-150"
                >
                  <Bot size={14} />
                  <span>Ask AI Copilot</span>
                </button>
              )}
              {onOpenPalette && (
                <button
                  type="button"
                  onClick={onOpenPalette}
                  className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 hover:text-[#F8FAFC] transition-colors duration-150"
                >
                  <Command size={13} />
                  <span>Ctrl+K</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Clean Profile Frame (no cluttered floating badges) */}
          <div className="w-full lg:w-2/5 flex justify-center lg:justify-end">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B1120] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <img
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Credibility Strip Directly Below Hero */}
      <CredibilityStrip />

      {/* Current & Featured Experience Section */}
      <section className="py-12 sm:py-16 border-t border-white/[0.06] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#06B6D4] font-semibold block mb-1">
                Work Experience
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
                Current &amp; Recent Roles
              </h2>
            </div>
            <Link
              to="/about"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-[#22D3EE] text-xs font-mono hover:underline"
            >
              <span>View Full Experience</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EXPERIENCE.slice(0, 2).map((job) => (
              <div
                key={job.id}
                className="glass rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/30 transition-colors duration-200"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-[#22D3EE] border border-cyan-500/25 font-semibold">
                      {job.company}
                    </span>
                    <span className="text-xs font-mono text-[#64748B]">
                      {job.period}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] mb-3">
                    {job.role}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {job.description.map((point, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-[#06B6D4] flex-shrink-0">→</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Case Studies Section */}
      <section id="flagships-section" className="py-16 sm:py-20 border-t border-white/[0.06] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#06B6D4] font-semibold block mb-2">
                Production Systems &amp; Live Previews
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
                Flagship Case Studies
              </h2>
              <p className="text-[#94A3B8] max-w-[65ch] text-sm sm:text-base mt-2 leading-[1.6]">
                Inspect live scaled app previews or toggle to <span className="text-violet-300 font-medium">System Architecture</span> to view end-to-end data &amp; AI pipelines.
              </p>
            </div>

            <Link
              to="/projects"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#22D3EE] border border-white/[0.08] text-xs font-mono transition-colors duration-200 self-start md:self-auto"
            >
              <span>All 24+ Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* 5 Flagship Case Studies Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {FLAGSHIP_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className={idx === 0 ? 'lg:col-span-2' : ''}
              >
                <FlagshipProjectCard
                  project={project}
                  index={idx}
                  onOpenVideo={(url, title) => setActiveVideo({ url, title })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorized Capability Matrix (Skills) */}
      <section className="py-16 sm:py-20 border-t border-white/[0.06] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-semibold block mb-2">
                Engineering Stack
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
                Capability Matrix
              </h2>
            </div>
            <Link
              to="/skills"
              className="min-h-[44px] inline-flex items-center gap-2 text-[#22D3EE] text-xs font-mono hover:underline"
            >
              <span>Full Experience &amp; Internships</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <CapabilityMatrix />
        </div>
      </section>

      {/* Internships & Training Section */}
      <section className="py-16 sm:py-20 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#06B6D4] font-semibold block mb-1">
                Hands-On Training
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
                Internships &amp; Programs
              </h2>
            </div>
            <Link to="/skills" className="min-h-[44px] inline-flex items-center gap-1.5 text-[#22D3EE] text-xs font-mono hover:underline">
              <span>Full Timeline</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERNSHIPS.slice(0, 3).map((internship) => (
              <div
                key={internship.id}
                className="glass rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/30 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#64748B] mb-3 gap-2">
                    <span className="text-[#22D3EE] font-semibold truncate">{internship.company}</span>
                    <span className="flex-shrink-0">{internship.period}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F8FAFC] mb-2 leading-snug">
                    {internship.role}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#94A3B8] mb-4 leading-relaxed">
                    {internship.description.slice(0, 2).map((point, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-[#06B6D4] flex-shrink-0">→</span>
                        <span className="line-clamp-2">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {internship.skills && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {internship.skills.slice(0, 4).map((s) => (
                      <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#94A3B8] border border-white/[0.06]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Certifications Section */}
      <section className="py-16 sm:py-20 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#64748B] font-semibold block mb-1">
                Verified Credentials
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
                Certifications &amp; Honors
              </h2>
            </div>
            <Link to="/resources" className="min-h-[44px] inline-flex items-center gap-1.5 text-[#22D3EE] text-xs font-mono hover:underline">
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATES.slice(0, 3).map((cert) => (
              <div
                key={cert.id}
                className="glass rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/30 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#64748B] mb-3">
                    <span className="text-[#22D3EE] font-semibold">{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F8FAFC] mb-2 leading-snug">
                    {cert.name}
                  </h3>
                  {cert.description && (
                    <p className="text-xs text-[#94A3B8] line-clamp-3 leading-[1.6] mb-4">
                      {cert.description}
                    </p>
                  )}
                </div>

                {cert.skills && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {cert.skills.slice(0, 4).map((s) => (
                      <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#94A3B8] border border-white/[0.06]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
