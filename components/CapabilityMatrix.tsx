import React from 'react';
import {
  Brain,
  Database,
  Code2,
  Cpu,
  Layers,
  Workflow,
  Terminal,
  Server,
  BarChart3,
  Container,
  GitBranch,
  Sparkles,
  FileSearch,
  ShieldCheck
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

interface CapabilityGroup {
  title: string;
  subtitle: string;
  accent: 'cyan' | 'violet' | 'emerald';
  items: { label: string; icon: React.ElementType }[];
}

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    title: 'GenAI & RAG',
    subtitle: 'Autonomous agents, retrieval pipelines & Arabic NLP',
    accent: 'cyan',
    items: [
      { label: 'LangGraph Multi-Agent', icon: Workflow },
      { label: 'ChromaDB & FAISS', icon: Database },
      { label: 'Llama 3.3 & Groq', icon: Sparkles },
      { label: 'Hybrid Semantic RAG', icon: FileSearch },
      { label: 'Arabic NLP & OCR', icon: Brain },
      { label: 'LoRA / PEFT Fine-Tuning', icon: Cpu },
    ],
  },
  {
    title: 'Full-Stack Systems',
    subtitle: 'Multi-tenant SaaS, real-time APIs & bilingual RTL UX',
    accent: 'violet',
    items: [
      { label: 'Next.js & React 19', icon: Layers },
      { label: 'TypeScript', icon: Code2 },
      { label: 'FastAPI Microservices', icon: Server },
      { label: 'PostgreSQL & Prisma', icon: Database },
      { label: 'Tailwind CSS v4', icon: Terminal },
      { label: '7-Role RBAC & Auth', icon: ShieldCheck },
    ],
  },
  {
    title: 'Data & DevOps',
    subtitle: 'ML pipelines, analytics & production deployment',
    accent: 'emerald',
    items: [
      { label: 'Python (Pandas / PyTorch)', icon: Code2 },
      { label: 'Power BI & DAX', icon: BarChart3 },
      { label: 'Docker & Containers', icon: Container },
      { label: 'n8n / Odoo Automation', icon: Workflow },
      { label: 'Git & Vercel CI/CD', icon: GitBranch },
      { label: 'SQL Data Modeling', icon: Database },
    ],
  },
];

export const CapabilityMatrix: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {CAPABILITY_GROUPS.map((group) => {
        const badgeColor =
          group.accent === 'cyan'
            ? 'text-[#22D3EE] border-cyan-500/30 bg-cyan-500/10'
            : group.accent === 'violet'
            ? 'text-violet-300 border-violet-500/30 bg-violet-500/10'
            : 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10';

        const iconColor =
          group.accent === 'cyan'
            ? 'text-[#06B6D4]'
            : group.accent === 'violet'
            ? 'text-[#8B5CF6]'
            : 'text-[#10B981]';

        return (
          <SpotlightCard key={group.title} className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-[#F8FAFC] tracking-tight">
                  {group.title}
                </h3>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${badgeColor}`}>
                  Production
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mb-5 leading-relaxed max-w-[65ch]">
                {group.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/30 transition-colors duration-200"
                    >
                      <Icon size={15} className={`${iconColor} flex-shrink-0`} />
                      <span className="text-xs font-mono text-[#F8FAFC] truncate">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>
        );
      })}
    </div>
  );
};

export default CapabilityMatrix;
