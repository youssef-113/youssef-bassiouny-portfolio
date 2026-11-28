import React, { useState } from 'react';
import { ExternalLink, Github, Video, Layers, CheckCircle2, Terminal, Eye } from 'lucide-react';
import { FlagshipCaseStudy } from '../types';
import SpotlightCard from './SpotlightCard';
import LiveProjectPreview from './LiveProjectPreview';

interface FlagshipProjectCardProps {
  project: FlagshipCaseStudy;
  index: number;
  onOpenVideo?: (videoUrl: string, title: string) => void;
}

export const FlagshipProjectCard: React.FC<FlagshipProjectCardProps> = ({ project, index, onOpenVideo }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'architecture'>('preview');
  const [showAllTech, setShowAllTech] = useState(false);

  const visibleTechLimit = 5;
  const displayedTech = showAllTech ? project.tech_stack : project.tech_stack.slice(0, visibleTechLimit);
  const hiddenTechCount = project.tech_stack.length - visibleTechLimit;

  return (
    <SpotlightCard className="h-full flex flex-col justify-between">
      {/* Top Header Bar */}
      <div className="p-5 sm:p-6 pb-4 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2 w-2 rounded-full bg-[#06B6D4]" />
          <span className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] font-semibold">
            Case Study #{String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-xs text-[#64748B] font-mono">•</span>
          <span className="text-xs text-[#64748B] font-mono">Flagship</span>
        </div>

        {/* UI Preview vs. System Architecture Toggle */}
        <div className="flex items-center p-1 rounded-xl bg-black/40 border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-200 ${
              activeTab === 'preview'
                ? 'bg-cyan-500/20 text-[#22D3EE] border border-cyan-500/30'
                : 'text-[#64748B] hover:text-[#F8FAFC]'
            }`}
          >
            <Eye size={13} />
            <span>UI Preview</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('architecture')}
            className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-200 ${
              activeTab === 'architecture'
                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                : 'text-[#64748B] hover:text-[#F8FAFC]'
            }`}
          >
            <Layers size={13} />
            <span>System Architecture</span>
          </button>
        </div>
      </div>

      {/* Title & Subtitle */}
      <div className="px-5 sm:px-6 pt-5">
        <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm font-mono text-[#64748B] mt-1">
          {project.subtitle}
        </p>
      </div>

      {/* Main Dynamic View: Live/Static Preview OR System Architecture */}
      <div className="p-5 sm:p-6 flex-grow">
        {activeTab === 'preview' ? (
          <div className="space-y-5 animate-fade-in">
            {/* macOS 16:9 Scaled Live Preview or Static Fallback */}
            <LiveProjectPreview
              title={project.title}
              liveUrl={project.live_url}
              embeddable={project.embeddable}
              fallbackImage={project.image_url}
              hasVideo={Boolean(project.video_url)}
              onOpenVideo={project.video_url ? () => onOpenVideo?.(project.video_url!, project.title) : undefined}
            />

            {/* Summary */}
            <p className="text-sm text-[#94A3B8] leading-[1.6] max-w-[65ch]">
              {project.summary}
            </p>

            {/* Concise Problem / Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-semibold block mb-1">
                  Problem
                </span>
                <p className="text-[#94A3B8] leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE] font-semibold block mb-1">
                  Solution
                </span>
                <p className="text-[#94A3B8] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Business Impact */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider font-semibold block mb-1.5">
                Production Impact
              </span>
              {project.business_impact.slice(0, 3).map((impact, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                  <CheckCircle2 size={14} className="text-[#06B6D4] flex-shrink-0 mt-0.5" />
                  <span>{impact}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 animate-fade-in">
            {/* Architecture Node Flow Diagram (unmounts iframe cleanly when active) */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#070B14] border border-violet-500/25">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-mono text-violet-300">
                  <Layers size={14} />
                  <span>System Architecture Flow</span>
                </div>
                <span className="text-[11px] font-mono text-[#64748B]">
                  {project.architecture_flow.length} Nodes
                </span>
              </div>

              <div className="space-y-2.5">
                {project.architecture_flow.map((node, nodeIdx) => (
                  <div key={nodeIdx}>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-violet-400/35 transition-colors duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start sm:items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-violet-500/20 border border-violet-500/30 text-violet-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
                          {nodeIdx + 1}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-semibold text-[#F8FAFC]">
                              {node.label}
                            </h4>
                            {node.subsystem && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-[#22D3EE] border border-cyan-500/20">
                                {node.subsystem}
                              </span>
                            )}
                          </div>
                          {node.description && (
                            <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                              {node.description}
                            </p>
                          )}
                        </div>
                      </div>
                      {node.tech && (
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#94A3B8] self-start sm:self-auto flex-shrink-0">
                          {node.tech}
                        </span>
                      )}
                    </div>

                    {nodeIdx < project.architecture_flow.length - 1 && (
                      <div className="flex justify-center my-1" aria-hidden="true">
                        <div className="w-px h-3 bg-gradient-to-b from-violet-500/50 to-cyan-500/50" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-xs font-mono text-[#64748B]">
                <Terminal size={13} className="text-[#06B6D4] flex-shrink-0" />
                <span className="text-[#94A3B8] break-words">{project.architecture_summary}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tech Stack Chips (Capped at 5 +N overflow) & Action Footer */}
      <div className="p-5 sm:p-6 pt-4 border-t border-white/[0.08] mt-auto bg-black/20">
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {displayedTech.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-[#94A3B8] border border-white/[0.08]"
            >
              {tech}
            </span>
          ))}
          {hiddenTechCount > 0 && !showAllTech && (
            <button
              type="button"
              onClick={() => setShowAllTech(true)}
              aria-label={`Show ${hiddenTechCount} more technologies`}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-cyan-500/10 text-[#22D3EE] border border-cyan-500/25 hover:bg-cyan-500/20 transition-colors duration-150"
            >
              +{hiddenTechCount}
            </button>
          )}
        </div>

        {/* Action Buttons (Min 44px tap target height) */}
        <div className="flex flex-wrap items-center gap-2.5">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#06B6D4] hover:bg-[#22D3EE] text-[#070B14] text-xs font-bold transition-colors duration-200"
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#F8FAFC] border border-white/[0.08] text-xs font-medium transition-colors duration-200"
            >
              <Github size={14} />
              <span>Repository</span>
            </a>
          )}
          {project.video_url && (
            <button
              type="button"
              onClick={() => onOpenVideo?.(project.video_url!, project.title)}
              className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-500/15 hover:bg-violet-500/25 text-violet-300 border border-violet-500/30 text-xs font-medium transition-colors duration-200"
            >
              <Video size={14} />
              <span>Video Demo</span>
            </button>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};

export default FlagshipProjectCard;
