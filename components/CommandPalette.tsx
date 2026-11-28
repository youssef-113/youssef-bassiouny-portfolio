import React, { useState, useEffect, useRef, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Terminal, ExternalLink, Copy, Check, MessageCircle, Github, Linkedin, Layers, User, Award, Mail, FileText } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWhatsApp: (projectType?: string) => void;
}

interface PaletteAction {
  id: string;
  category: 'Navigation' | 'Live Demos' | 'Actions & Contact';
  title: string;
  subtitle?: string;
  icon: React.ElementType;
  shortcut?: string;
  perform: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenWhatsApp,
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const commandPaletteInputId = useId();

  // Focus input whenever opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const actions: PaletteAction[] = [
    // Navigation
    {
      id: 'nav-home',
      category: 'Navigation',
      title: 'Go to Hero & Overview',
      subtitle: 'Home page, headline & credibility strip',
      icon: Terminal,
      perform: () => {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-flagships',
      category: 'Navigation',
      title: 'Explore Flagship Case Studies',
      subtitle: 'Genesis CRM, ACEB, GenPOS, DocMind, Yovy Island',
      icon: Layers,
      perform: () => {
        navigate('/');
        const el = document.getElementById('flagships-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-experience',
      category: 'Navigation',
      title: 'View Work Experience',
      subtitle: 'Genesis Solutions, Vmax, Hoven, Cloudjet LLC',
      icon: User,
      perform: () => {
        navigate('/about');
        onClose();
      },
    },
    {
      id: 'nav-projects',
      category: 'Navigation',
      title: 'Browse All 24+ Projects',
      subtitle: 'Data science, ML, computer vision & full-stack apps',
      icon: Layers,
      perform: () => {
        navigate('/projects');
        onClose();
      },
    },
    {
      id: 'nav-certifications',
      category: 'Navigation',
      title: 'View Certifications & Honors',
      subtitle: 'DEPI, Cloudjet 1st Place, Cairo University',
      icon: Award,
      perform: () => {
        navigate('/resources');
        onClose();
      },
    },
    {
      id: 'nav-contact',
      category: 'Navigation',
      title: 'Contact Youssef',
      subtitle: 'WhatsApp, direct email, and inquiry form',
      icon: Mail,
      perform: () => {
        navigate('/contact');
        onClose();
      },
    },

    // Live Demos
    {
      id: 'demo-genesis',
      category: 'Live Demos',
      title: 'Launch Genesis CRM Live App',
      subtitle: 'https://crm-markting-genesis.vercel.app/',
      icon: ExternalLink,
      perform: () => {
        window.open('https://crm-markting-genesis.vercel.app/', '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'demo-genpos',
      category: 'Live Demos',
      title: 'Launch GenPOS Live App',
      subtitle: 'https://pos-genisis.vercel.app/',
      icon: ExternalLink,
      perform: () => {
        window.open('https://pos-genisis.vercel.app/', '_blank', 'noopener,noreferrer');
        onClose();
      },
    },

    // Actions & Contact
    {
      id: 'act-cv',
      category: 'Actions & Contact',
      title: 'View / Download CV (Resume PDF)',
      subtitle: 'Youssef Bassiony AI Engineer .pdf',
      icon: FileText,
      perform: () => {
        window.open('/Youssef Bassiony AI Engineer .pdf', '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'act-whatsapp',
      category: 'Actions & Contact',
      title: 'Chat on WhatsApp Business',
      subtitle: '+20 100 172 5166 — Opens project builder drawer',
      icon: MessageCircle,
      perform: () => {
        onClose();
        onOpenWhatsApp();
      },
    },
    {
      id: 'act-email',
      category: 'Actions & Contact',
      title: 'Copy Email Address',
      subtitle: 'youssefbassiony113@gmail.com',
      icon: Copy,
      perform: () => {
        navigator.clipboard.writeText(SOCIAL_LINKS.email);
        showToast('Email copied to clipboard: youssefbassiony113@gmail.com');
      },
    },
    {
      id: 'act-github',
      category: 'Actions & Contact',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/youssef-113',
      icon: Github,
      perform: () => {
        window.open(SOCIAL_LINKS.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'act-linkedin',
      category: 'Actions & Contact',
      title: 'Open LinkedIn Profile',
      subtitle: 'linkedin.com/in/youssef-bassiony',
      icon: Linkedin,
      perform: () => {
        window.open(SOCIAL_LINKS.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  // Filter actions based on search
  const filteredActions = actions.filter((act) => {
    const term = query.toLowerCase();
    return (
      act.title.toLowerCase().includes(term) ||
      (act.subtitle && act.subtitle.toLowerCase().includes(term)) ||
      act.category.toLowerCase().includes(term)
    );
  });

  // Handle keyboard navigation (ArrowUp, ArrowDown, Enter, Escape)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredActions.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % (filteredActions.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredActions[selectedIndex]) {
          filteredActions[selectedIndex].perform();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredActions, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 p-4 bg-black/75 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-[#0B1120] border border-cyan-500/30 shadow-2xl shadow-cyan-950/60 overflow-hidden flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-black/40">
          <Search size={18} className="text-cyan-400 flex-shrink-0" />
          <label htmlFor={commandPaletteInputId} className="sr-only">
            Search commands, projects, and actions
          </label>
          <input
            id={commandPaletteInputId}
            ref={inputRef}
            type="text"
            placeholder="Type a command or search (e.g. Genesis, WhatsApp, Copilot, Email)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-white text-sm placeholder-gray-500 focus:outline-none font-mono"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-gray-400">
            ESC
          </kbd>
        </div>

        {/* Action List */}
        <div className="p-2 space-y-1 overflow-y-auto max-h-[60vh]">
          {filteredActions.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-xs font-mono">
              No matching actions found for "{query}".
            </div>
          ) : (
            filteredActions.map((action, idx) => {
              const Icon = action.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={action.id}
                  onClick={() => action.perform()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`p-3 rounded-xl cursor-pointer flex items-center justify-between gap-3 transition-all ${
                    isSelected
                      ? 'bg-cyan-500/15 border border-cyan-500/30 text-white'
                      : 'hover:bg-white/[0.04] text-gray-300 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected
                          ? 'bg-cyan-500 text-gray-950 font-bold'
                          : 'bg-white/5 text-gray-400'
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate text-white">
                        {action.title}
                      </p>
                      {action.subtitle && (
                        <p className="text-[11px] font-mono text-gray-400 truncate">
                          {action.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/5 hidden sm:inline-block flex-shrink-0">
                    {action.category}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Helper */}
        <div className="p-3 bg-black/40 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-500">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-cyan-400/80">Youssef Bassiouny Portfolio</span>
        </div>

        {/* Toast confirmation overlay */}
        {toastMessage && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-emerald-500 text-gray-950 text-xs font-bold shadow-2xl flex items-center gap-2 animate-fade-in z-50">
            <Check size={14} />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommandPalette;
