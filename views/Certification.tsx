import React, { useState } from 'react';
import { CERTIFICATES } from '../constants';
import { X, Calendar, Building2, Award as AwardIcon, ExternalLink, CheckCircle } from 'lucide-react';
import { Certificate } from '../types';
import SpotlightCard from '../components/SpotlightCard';

const Resources: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <div className="animate-fade-in py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-[#22D3EE] text-xs font-mono mb-5">
            <AwardIcon size={15} />
            <span>Verified Credentials</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] tracking-tight mb-4">
            Certifications &amp; Achievements
          </h1>
          <p className="text-[#94A3B8] max-w-[65ch] mx-auto text-base md:text-lg leading-[1.6]">
            Professional certifications, specialized AI/ML training programs, and industry recognitions.
          </p>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert) => (
            <SpotlightCard
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Certificate Image */}
                <div className="relative aspect-video overflow-hidden bg-[#070B14] border-b border-white/[0.08]">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <AwardIcon size={56} className="text-[#64748B]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#22D3EE]">
                      <ExternalLink size={14} />
                      View Credential
                    </span>
                  </div>
                </div>

                {/* Certificate Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-[#F8FAFC] text-base mb-1 line-clamp-2 group-hover:text-[#22D3EE] transition-colors duration-200">
                        {cert.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                        <Building2 size={13} className="text-[#06B6D4] flex-shrink-0" />
                        <span className="line-clamp-1">{cert.issuer}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-[11px] font-mono text-emerald-300 flex-shrink-0">
                      <CheckCircle size={11} />
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#64748B]">
                    <Calendar size={13} />
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>

              {/* Skills Preview */}
              {cert.skills && cert.skills.length > 0 && (
                <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {cert.skills.slice(0, 4).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-white/[0.04] border border-white/[0.06] rounded text-[11px] font-mono text-[#94A3B8]"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 4 && (
                    <span className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/25 rounded text-[11px] font-mono text-[#22D3EE]">
                      +{cert.skills.length - 4}
                    </span>
                  )}
                </div>
              )}
            </SpotlightCard>
          ))}
        </div>

        {/* Certificate Details Modal */}
        {selectedCert && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="glass-elevated rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slide-up"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 bg-[#0B1120]/95 backdrop-blur-md border-b border-white/[0.08] p-5 sm:p-6 flex items-center justify-between z-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  Certificate Details
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.06] transition-colors"
                  aria-label="Close certificate details"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#070B14]">
                  {selectedCert.image ? (
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.name}
                      className="w-full h-auto object-contain max-h-[480px] mx-auto"
                    />
                  ) : (
                    <div className="w-full h-56 flex items-center justify-center">
                      <AwardIcon size={56} className="text-[#64748B]" />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-2">
                    {selectedCert.name}
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-white/[0.03] border border-white/[0.08] rounded-xl">
                    <Building2 className="text-[#06B6D4] mt-0.5 flex-shrink-0" size={18} />
                    <div className="flex-1">
                      <p className="text-xs font-mono text-[#64748B] mb-1">Issuing Organization</p>
                      {selectedCert.company_link ? (
                        <a
                          href={selectedCert.company_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-sm text-[#F8FAFC] hover:text-[#22D3EE] transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>{selectedCert.issuer}</span>
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <p className="font-semibold text-sm text-[#F8FAFC]">{selectedCert.issuer}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white/[0.03] border border-white/[0.08] rounded-xl">
                    <Calendar className="text-[#8B5CF6] mt-0.5 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs font-mono text-[#64748B] mb-1">Issue Date</p>
                      <p className="font-semibold text-sm font-mono text-[#F8FAFC]">{selectedCert.date}</p>
                    </div>
                  </div>
                </div>

                {selectedCert.description && (
                  <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.08]">
                    <p className="text-xs font-mono text-[#64748B] mb-1.5 uppercase tracking-wider">Description</p>
                    <p className="text-sm text-[#94A3B8] leading-[1.6]">
                      {selectedCert.description}
                    </p>
                  </div>
                )}

                {selectedCert.skills && selectedCert.skills.length > 0 && (
                  <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.08]">
                    <p className="text-xs font-mono text-[#64748B] mb-2.5 uppercase tracking-wider">
                      Technical Skills &amp; Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white/[0.04] border border-white/[0.08] rounded-lg text-xs font-mono text-[#94A3B8]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;
