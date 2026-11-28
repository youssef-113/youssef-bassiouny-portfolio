import React, { ReactNode, useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import DynamicBackground from './DynamicBackground';
import WhatsAppButton from './WhatsAppButton';
import WhatsAppDrawer from './WhatsAppDrawer';
import PortfolioCopilot from './PortfolioCopilot';
import CommandPalette from './CommandPalette';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [whatsAppProject, setWhatsAppProject] = useState<string | undefined>();
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Global Ctrl + K / Cmd + K listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleOpenWhatsApp = (projectType?: string) => {
    setWhatsAppProject(projectType);
    setIsWhatsAppOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative text-[#94A3B8] overflow-x-hidden">
      <DynamicBackground />
      
      {/* Top Navbar */}
      <Navbar
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
        onOpenWhatsApp={() => handleOpenWhatsApp()}
      />

      {/* Main Content Area */}
      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 w-full z-10" id="main-content">
        {/* Pass down trigger handlers through context or clone if needed, but components can also import or trigger */}
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child as React.ReactElement<any>, {
              onOpenWhatsApp: handleOpenWhatsApp,
              onOpenCopilot: () => setIsCopilotOpen(true),
              onOpenPalette: () => setIsPaletteOpen(true),
            });
          }
          return child;
        })}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Business Button (Bottom-Right) */}
      <WhatsAppButton onClick={() => handleOpenWhatsApp()} />

      {/* Interactive AI Portfolio Copilot (Bottom-Left) */}
      <PortfolioCopilot
        isOpen={isCopilotOpen}
        onToggle={() => setIsCopilotOpen((prev) => !prev)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* Smart WhatsApp Business Lead Drawer */}
      <WhatsAppDrawer
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        defaultProject={whatsAppProject}
      />

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />
    </div>
  );
};

export default Layout;
