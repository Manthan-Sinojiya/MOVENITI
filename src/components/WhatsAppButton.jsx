import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function WhatsAppButton({ customMessage }) {
  const { settings } = useAuth();
  const [showTooltip, setShowTooltip] = useState(false);

  const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
  const messageText = customMessage || settings.whatsappDefaultMsg || "Hello MOVENITI, I would like to inquire about your corporate services.";
  
  const handleOpen = () => {
    const encoded = encodeURIComponent(messageText);
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto">
      {/* Dynamic Hover / Active Tooltip */}
      {showTooltip && (
        <div className="mb-3 p-3 rounded-2xl bg-slate-900/95 border border-slate-800 text-white shadow-2xl backdrop-blur-md max-w-xs text-xs space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between font-bold text-emerald-400">
            <span>Instant Corporate Chat</span>
            <button onClick={() => setShowTooltip(false)} className="text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-slate-300 text-[11px] leading-snug">
            Need urgent staffing, recruitment or IT solutions? Chat directly with MOVENITI specialists.
          </p>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={handleOpen}
        onMouseEnter={() => setShowTooltip(true)}
        className="relative group w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-xl shadow-emerald-950/60 hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <div className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 group-hover:opacity-75 blur-md transition duration-500 animate-pulse" />
        <MessageSquare className="w-7 h-7 relative z-10 fill-white stroke-none" />
      </button>
    </div>
  );
}
