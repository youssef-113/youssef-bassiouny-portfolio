import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Command, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenWhatsApp?: () => void;
}

const NAV_ITEMS = [
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/about' },
  { name: 'Certifications', path: '/resources' },
  { name: 'Skills', path: '/skills' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette, onOpenWhatsApp }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed w-full top-0 z-40 h-16 bg-[#070B14]/80 backdrop-blur-md border-b border-white/[0.05] transition-colors duration-200">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex-shrink-0 flex items-center gap-2.5 group min-h-[44px]"
          aria-label="Youssef Bassiouny Home"
        >
          <div className="relative w-9 h-9 overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B1120] p-0.5 transition-colors duration-200 group-hover:border-[#06B6D4]">
            <img
              src="/images/website-logo.jpg"
              alt="Youssef Bassiouny Logo"
              className="w-full h-full object-contain rounded"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/formal-photo.jpg';
              }}
            />
          </div>
          <span className="font-bold text-sm sm:text-base tracking-tight text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors duration-200">
            Youssef Bassiouny
          </span>
        </Link>

        {/* Desktop 4-Link Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname.toLowerCase() === item.path.toLowerCase();
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-xs font-mono tracking-wide transition-colors duration-200 py-2 relative ${
                  isActive ? 'text-[#22D3EE] font-semibold' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#06B6D4] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Ctrl+K Pill + WhatsApp Business CTA */}
        <div className="hidden sm:flex items-center gap-2.5">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette (Ctrl+K)"
              className="min-h-[38px] flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-200 text-xs font-mono"
            >
              <Command size={13} className="text-[#06B6D4]" />
              <kbd className="text-[11px] text-[#64748B]">Ctrl+K</kbd>
            </button>
          )}

          {onOpenWhatsApp && (
            <button
              type="button"
              onClick={onOpenWhatsApp}
              aria-label="Open WhatsApp Business Lead Drawer"
              className="min-h-[38px] flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/35 text-xs font-semibold transition-colors duration-200"
            >
              <MessageCircle size={14} className="text-[#25D366]" />
              <span>WhatsApp Business</span>
            </button>
          )}
        </div>

        {/* Mobile Controls (Min 44x44px tap targets) */}
        <div className="flex md:hidden items-center gap-1.5">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#22D3EE]"
            >
              <Command size={18} />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05] focus:outline-none"
            aria-label={isOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden absolute w-full bg-[#070B14]/95 border-b border-white/[0.08] backdrop-blur-xl transition-all duration-200 ease-out ${
          isOpen ? 'max-h-screen opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="flex flex-col px-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname.toLowerCase() === item.path.toLowerCase();
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={closeMenu}
                className={`min-h-[44px] flex items-center text-sm font-mono px-4 py-2.5 rounded-xl transition-colors duration-150 ${
                  isActive
                    ? 'text-[#22D3EE] bg-cyan-500/10 border border-cyan-500/25 font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          {onOpenWhatsApp && (
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenWhatsApp();
              }}
              className="min-h-[44px] w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-[#070B14] font-bold text-sm mt-2"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Business</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
