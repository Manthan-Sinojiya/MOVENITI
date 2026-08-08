import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function CTASection() {
  const { settings } = useAuth();

  const handleWhatsAppClick = () => {
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(settings.whatsappDefaultMsg || "Hello MOVENITI, I would like to inquire about your corporate services.");
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="w-full px-[3px] relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-sky-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-sky-400" />
          <span>Ready to Scale Your Team?</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl mx-auto">
          Partner with MOVENITI for Premier Staffing & Software Excellence
        </h2>

        <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
          Contact our corporate leadership team today to discuss candidate hiring, contract deployments, training programs, or custom software builds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
          >
            <MessageSquare className="w-5 h-5 text-white" />
            <span>Connect via WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm transition-all text-center shadow-md"
          >
            Request Official Proposal
          </Link>
        </div>

      </div>
    </section>
  );
}
