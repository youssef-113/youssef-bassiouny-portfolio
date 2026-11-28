import React from 'react';
import { Layers, Database, Cpu, Award, CheckCircle, GraduationCap, ArrowUpRight } from 'lucide-react';
import { CREDIBILITY_ITEMS } from '../constants';

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Database,
  Cpu,
  Award,
  CheckCircle,
  GraduationCap
};

export const CredibilityStrip: React.FC = () => {
  return (
    <section aria-label="Professional Credibility and Track Record" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 mb-16 relative z-20">
      <div className="glass rounded-2xl p-4 sm:p-5 lg:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="text-xs uppercase tracking-widest font-mono text-cyan-400 font-semibold">
              Verified Production Track Record
            </span>
          </div>
          <span className="text-xs text-gray-400 font-mono hidden lg:block">
            Enterprise SaaS • RAG Microservices • Real-Time Systems
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {CREDIBILITY_ITEMS.map((item, idx) => {
            const Icon = iconMap[item.icon || 'Layers'] || Layers;
            return (
              <div
                key={item.company}
                className="group relative p-3 sm:p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-medium">
                      {item.badge}
                    </span>
                    <Icon size={14} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                    {item.company}
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                    {item.role}
                  </p>
                </div>
                {item.detail && (
                  <p className="text-[11px] text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                    {item.detail}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CredibilityStrip;
