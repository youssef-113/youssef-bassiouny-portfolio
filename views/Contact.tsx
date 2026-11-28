import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, Loader2, Github, Linkedin, MessageCircle, Briefcase, Database, Code, UserCheck, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS, SOCIAL_MEDIA_CARDS } from '../constants';

interface ContactProps {
  onOpenWhatsApp?: (projectType?: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenWhatsApp }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    const serviceId = import.meta.env.VITE_SERVICE_ID || 'service_default';
    const templateId = import.meta.env.VITE_TEMPLATE_ID || 'template_default';
    const publicKey = import.meta.env.VITE_PUBLIC_KEY || 'public_key_default';

    emailjs.send(serviceId, templateId, {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: SOCIAL_LINKS.email
    }, publicKey)
      .then((result) => {
        console.log('Email sent successfully:', result.text);
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch((error) => {
        console.error('Email send error:', error);
        setStatus('error');
      });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIAL_LINKS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const iconMap: Record<string, React.ElementType> = {
    Github,
    Linkedin,
    MessageCircle,
    Mail,
    Briefcase,
    Database,
    Code,
    UserCheck
  };

  return (
    <div className="animate-fade-in py-12 relative">
      <div className="max-w-7xl mx-auto">
        {/* Main Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono border border-cyan-500/20 mb-4">
            <Sparkles size={13} className="text-cyan-400" />
            <span>Direct Communication & Project Inquiries</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold mb-4 text-white tracking-tight">
            Let's Build Something Exceptional
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Have a production SaaS, RAG pipeline, or AI agent workflow to build? I reply promptly via WhatsApp Business or official email.
          </p>
        </div>

        {/* 3 Prominent Priority Cards: WhatsApp Business, Email, and GitHub */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. WhatsApp Business Priority Card */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl border border-emerald-500/30 bg-emerald-950/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
                    <MessageCircle size={26} />
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                    Fastest Response (~1h)
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">WhatsApp Business</h3>
                <p className="text-sm font-mono text-emerald-400 mb-2">+20 100 172 5166</p>
                <p className="text-xs text-gray-300 leading-relaxed mb-6">
                  Direct line for project scoping, architecture consulting, and rapid quote estimation.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                {onOpenWhatsApp && (
                  <button
                    type="button"
                    onClick={() => onOpenWhatsApp()}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Open Project Drawer</span>
                    <ArrowRight size={14} />
                  </button>
                )}
                <a
                  href={SOCIAL_LINKS.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-emerald-300 border border-emerald-500/20 text-xs font-mono text-center transition-all"
                >
                  Direct wa.me Link
                </a>
              </div>
            </div>

            {/* 2. Email Card with One-Click Copy */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl border border-cyan-500/30 bg-cyan-950/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/20">
                    <Mail size={24} />
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold">
                    Formal Inquiries
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Email Directly</h3>
                <p className="text-xs font-mono text-cyan-400 mb-2 truncate">youssefbassiony113@gmail.com</p>
                <p className="text-xs text-gray-300 leading-relaxed mb-6">
                  Ideal for detailed RFP proposals, NDA requests, and contract documents.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full py-2.5 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all transform hover:-translate-y-0.5"
                >
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Email Copied to Clipboard!' : 'Copy Email Address'}</span>
                </button>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-mono text-center transition-all"
                >
                  Open in Mail Client
                </a>
              </div>
            </div>

            {/* 3. GitHub Profile Card */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-lg">
                    <Github size={26} />
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/10 text-gray-300 border border-white/10 font-semibold">
                    Open Source
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">GitHub Repositories</h3>
                <p className="text-xs font-mono text-gray-400 mb-2">github.com/youssef-113</p>
                <p className="text-xs text-gray-300 leading-relaxed mb-6">
                  Inspect production commits, FastAPI microservices, LangGraph graphs, and Next.js frontend code.
                </p>
              </div>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <span>Browse Code on GitHub</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Contact Form & Location Section */}
        <section className="border-t border-white/10 pt-16 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display text-white mb-2">Send an Inline Message</h2>
            <p className="text-gray-400 text-sm">Or send a structured message right from this browser</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Info details */}
            <div className="space-y-4">
              <div className="glass p-6 rounded-2xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2">Location & Timezone</h3>
                <div className="flex items-center gap-3 text-sm text-gray-300 font-mono">
                  <MapPin size={18} className="text-cyan-400 flex-shrink-0" />
                  <span>{SOCIAL_LINKS.location} (UTC+2 / GMT+2)</span>
                </div>
                <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                  Available for synchronous overlap with European, UK, Gulf (Saudi/UAE), and US East Coast business hours.
                </p>
              </div>

              <div className="glass p-6 rounded-2xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2">Engagement Models</h3>
                <ul className="text-xs text-gray-300 space-y-2 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>Fixed-Scope Full-Stack or AI MVP Builds</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                    <span>Monthly Retainer Architecture & AI Engineering</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Full-Time or Senior Technical Contractor Roles</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="glass p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-gray-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="e.g. John Doe / Tech Lead"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-gray-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="contact-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-gray-300 mb-1.5">
                  Project Details or Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  placeholder="Tell me about your product requirements, timeline, and goals..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  status === 'success'
                    ? 'bg-emerald-500 text-gray-950'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-gray-950 shadow-lg shadow-cyan-500/20'
                }`}
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Dispatching Message...</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <Check size={18} />
                    <span>Message Dispatched Successfully!</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Extended Social Media & Platform Cards */}
        <section className="border-t border-white/10 pt-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold font-display text-white mb-2">Connected Platforms</h2>
            <p className="text-gray-400 text-xs font-mono">Professional networks, freelance platforms & code repositories</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SOCIAL_MEDIA_CARDS.map((social) => {
              const Icon = iconMap[social.icon] || Mail;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass p-4 rounded-xl border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col items-center text-center group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-cyan-500/20 flex items-center justify-center text-gray-300 group-hover:text-cyan-400 mb-2 transition-colors">
                    <Icon size={20} />
                  </div>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">{social.name}</h4>
                  <p className="text-[10px] font-mono text-gray-500 truncate w-full">{social.username}</p>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
