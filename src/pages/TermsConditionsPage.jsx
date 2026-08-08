import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function TermsConditionsPage() {
  const { settings } = useAuth();

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="w-full px-[3px] max-w-4xl mx-auto space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Legal Framework</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Terms & Conditions</h1>
          <p className="text-xs text-slate-500 mt-2 font-mono">Entity: MOVENITI ({settings.registrationNo || 'UDYAM-UP-28-0233774'})</p>
        </div>

        <div className="glass-card-light p-8 rounded-3xl border border-slate-200 space-y-6 text-slate-600 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing the MOVENITI corporate web platform, engaging our recruitment, staffing, training, or software services, you agree to comply with these terms of service and relevant statutory government regulations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Service Delivery & Scope</h2>
            <p>
              All candidate placements, contractual staffing agreements, NATS/NAPS apprenticeship schemes, and software development projects are executed under mutually signed corporate Master Service Agreements (MSAs) and Statements of Work (SOW).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property</h2>
            <p>
              All proprietary software products (Task Manager, LMS, Hospital Management System, Lead Manager CRM, Ticket Manager, POS) remain the intellectual property of MOVENITI unless explicitly transferred under custom software contracts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of India. Jurisdiction resides with the courts of Greater Noida / Uttar Pradesh.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
