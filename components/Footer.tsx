import React, { useState } from 'react';
import { Github, MessageCircle, Copy, Check } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIAL_LINKS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#070B14]/75 backdrop-blur-md pt-12 pb-24 sm:pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Mini CTA Banner */}
        <div className="glass rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight">
              Have an AI or SaaS system to build?
            </h3>
            <p className="text-sm text-[#94A3B8] mt-1 max-w-[65ch] leading-relaxed">
              Let&apos;s architect and ship production multi-tenant apps, RAG pipelines, or enterprise automation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Direct WhatsApp Business CTA */}
            <a
              href={`https://wa.me/201001725166?text=${encodeURIComponent(
                'Hi Youssef, I just viewed your portfolio and would like to discuss an AI or SaaS project.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#10B981] text-[#070B14] font-bold text-xs sm:text-sm transition-colors duration-200"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Business</span>
            </a>

            {/* One-Click Copy Email */}
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address youssefbassiony113@gmail.com"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#F8FAFC] border border-white/[0.08] text-xs font-mono transition-colors duration-200"
            >
              {copiedEmail ? (
                <>
                  <Check size={15} className="text-[#10B981]" />
                  <span className="text-[#10B981]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={15} className="text-[#06B6D4]" />
                  <span>{SOCIAL_LINKS.email}</span>
                </>
              )}
            </button>

            {/* Direct GitHub Link */}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Youssef Bassiouny GitHub"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-[#F8FAFC] border border-white/[0.08] text-xs font-mono transition-colors duration-200"
            >
              <Github size={16} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-[#64748B]">
          <p>&copy; {year} Youssef Bassiouny — Generative AI Engineer &amp; Full-Stack Systems Builder.</p>
          <p>Cairo, Egypt • +20 100 172 5166</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
