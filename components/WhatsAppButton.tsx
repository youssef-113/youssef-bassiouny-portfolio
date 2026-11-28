import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';

interface WhatsAppButtonProps {
  onClick: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ onClick }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        type="button"
        onClick={onClick}
        title="Chat on WhatsApp Business"
        aria-label="Chat on WhatsApp Business with Youssef Bassiouny"
        className="relative w-13 h-13 min-w-[52px] min-h-[52px] rounded-full bg-[#25D366] hover:bg-[#10B981] text-[#070B14] shadow-lg shadow-emerald-950/50 flex items-center justify-center transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        <WhatsAppIcon size={26} />
      </button>
    </div>
  );
};

export default WhatsAppButton;
