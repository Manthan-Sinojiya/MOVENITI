import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone, Mail, MapPin, MessageSquare, ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Footer() {
  const { settings } = useAuth();

  const handleWhatsAppClick = () => {
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(settings.whatsappDefaultMsg || "Hello MOVENITI, I would like to inquire about your corporate services.");
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs relative overflow-hidden">

      {/* Main Footer Links & Contact */}
      <div className="w-full px-[3px] py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">

          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Logo size="md" variant="dark" />

            <p className="text-slate-600 leading-relaxed text-xs">
              MOVENITI is a premier corporate platform providing high-impact Talent Acquisition, Executive Staffing, Corporate Upskilling, and Enterprise Technology Solutions.
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 font-mono text-[11px] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
              <span>UDYAM Reg: <strong>{settings.registrationNo || 'UDYAM-UP-28-0233774'}</strong></span>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 font-medium">
              {['Home', 'About Us', 'Services', 'Products', 'Clients', 'Careers', 'Contact'].map((item, idx) => {
                const path = item === 'Home' ? '/' : `/${item.toLowerCase().replace(' us', '').replace(' ', '')}`;
                return (
                  <li key={idx}>
                    <Link to={path} className="hover:text-sky-600 transition-colors flex items-center gap-1 group">
                      <span className="group-hover:translate-x-1 transition-transform">› {item}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Corporate Offerings</h4>
            <ul className="space-y-2 text-slate-600 font-medium">
              <li>Talent Acquisition</li>
              <li>Contractual & Temporary Staffing</li>
              <li>Corporate Training & Upskilling</li>
              <li>Train & Deployment Model</li>
              <li>NATS / NAPS Apprenticeships</li>
              <li>Enterprise Web & DMS Systems</li>
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Corporate Office</h4>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {settings.officeAddress || 'C-405, Earthcon Sanskriti, Sector-01, Greater Noida (W), UP, 201306'}
                </span>
              </div>

              <div className="flex items-center gap-3 font-mono">
                <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-sky-600">{settings.phone || '+91 1204256430'}</a>
              </div>

              <div className="flex items-center gap-3 font-mono">
                <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-sky-600">{settings.email || 'Info@Moveniti.com'}</a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Connect via WhatsApp</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-200 py-6 bg-slate-50 text-center text-slate-600 text-[11px] font-bold">
        <div className="w-full px-[3px] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-bold">© {new Date().getFullYear()} MOVENITI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a 
              href="https://pigopi.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sky-600 hover:text-sky-700 transition-colors font-bold"
            >
              Powered by Pigopi
            </a>
            <Link to="/privacy" className="hover:text-slate-900 transition-colors font-bold">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-900 transition-colors font-bold">Terms of Service</Link>
            <Link to="/admin" className="hover:text-sky-600 transition-colors font-mono font-bold">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
