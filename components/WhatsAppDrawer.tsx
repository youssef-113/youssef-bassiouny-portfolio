import React, { useState, useId } from 'react';
import { X, MessageCircle, Send, Sparkles, Check, Copy, ArrowRight, User, FileText } from 'lucide-react';

interface WhatsAppDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

const PROJECT_TYPE_CHIPS = [
  'AI Automation & Agents',
  'Custom CRM / SaaS Build',
  'RAG / Document AI',
  'Full-Stack Web App',
  'Hiring / Recruiter Inquiry',
];

export const WhatsAppDrawer: React.FC<WhatsAppDrawerProps> = ({
  isOpen,
  onClose,
  defaultProject,
}) => {
  const [selectedChip, setSelectedChip] = useState<string>(
    defaultProject || PROJECT_TYPE_CHIPS[0]
  );
  const [visitorName, setVisitorName] = useState<string>('');
  const [projectNote, setProjectNote] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const nameInputId = useId();
  const noteInputId = useId();

  if (!isOpen) return null;

  // Build the dynamic WhatsApp message
  const generateMessage = (): string => {
    let msg = `Hi Youssef!`;
    if (visitorName.trim()) {
      msg = `Hi Youssef, my name is ${visitorName.trim()}.`;
    }
    msg += ` I'm reaching out regarding: ${selectedChip}.`;
    if (projectNote.trim()) {
      msg += `\n\nProject details: ${projectNote.trim()}`;
    } else {
      msg += `\n\nI'd like to discuss an opportunity / project timeline and technical scope.`;
    }
    return msg;
  };

  const rawMessage = generateMessage();
  const encodedUrl = `https://wa.me/201001725166?text=${encodeURIComponent(rawMessage)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-drawer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#0B1120] border border-emerald-500/30 shadow-2xl shadow-emerald-950/40 overflow-hidden flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-950/50 via-[#0B1120] to-[#0B1120] border-b border-emerald-500/20 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
              <MessageCircle size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="whatsapp-drawer-title" className="text-lg font-bold text-white tracking-tight">
                  Start a Project via WhatsApp
                </h3>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              </div>
              <p className="text-xs text-emerald-400/90 font-mono">
                Direct to Youssef Bassiouny (+20 100 172 5166)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close WhatsApp Drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {/* Select Project Scope Chips */}
          <div>
            <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block mb-2 font-semibold">
              1. What can I build or solve for you?
            </label>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPE_CHIPS.map((chip) => {
                const isSelected = selectedChip === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSelectedChip(chip)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-emerald-500 text-gray-950 font-bold shadow-md shadow-emerald-500/20'
                        : 'bg-white/5 text-gray-300 border border-white/10 hover:border-emerald-500/40 hover:text-emerald-300'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Inputs */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label
                htmlFor={nameInputId}
                className="text-xs font-mono text-gray-400 mb-1 flex items-center gap-1.5"
              >
                <User size={13} className="text-emerald-400" />
                <span>Your Name or Company (Optional)</span>
              </label>
              <input
                id={nameInputId}
                type="text"
                placeholder="e.g. Alex Vance, Tech Lead at FinTech Corp"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor={noteInputId}
                className="text-xs font-mono text-gray-400 mb-1 flex items-center gap-1.5"
              >
                <FileText size={13} className="text-emerald-400" />
                <span>Quick Note / Goal (Optional)</span>
              </label>
              <textarea
                id={noteInputId}
                rows={2}
                placeholder="e.g. We need a multi-tenant CRM with RAG search over our legal docs..."
                value={projectNote}
                onChange={(e) => setProjectNote(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Dynamic Message Preview */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">
                Live Message Preview:
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-black/60 border border-emerald-500/30 text-xs font-mono text-gray-300 whitespace-pre-wrap leading-relaxed shadow-inner">
              {rawMessage}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 bg-black/30 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-gray-400 text-center sm:text-left">
            Usually replies within <strong className="text-emerald-400">1-2 hours</strong>.
          </span>
          <a
            href={encodedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <span>Continue to WhatsApp Business</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppDrawer;
