import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PrivacyPolicyPage() {
  const { settings } = useAuth();

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="w-full px-[3px] max-w-4xl mx-auto space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Corporate Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500 mt-2 font-mono">Last Updated: August 2026 | UDYAM Reg: {settings.registrationNo || 'UDYAM-UP-28-0233774'}</p>
        </div>

        <div className="glass-card-light p-8 rounded-3xl border border-slate-200 space-y-6 text-slate-600 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Information Collection</h2>
            <p>
              MOVENITI collects personal and enterprise information submitted voluntarily via our contact forms, career job applications, and WhatsApp communication channels. This information includes names, email addresses, phone numbers, resume documents, and corporate staffing requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Use of Information</h2>
            <p>
              We utilize collected data strictly for talent recruitment matching, contract staffing operations, corporate training administration, customer relationship management, and legal statutory compliance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Data Security</h2>
            <p>
              MOVENITI employs industry-standard encrypted storage, SSL communication protocols, and restricted role-based administrative access to protect candidate and partner data.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Contact Information</h2>
            <p>
              For privacy inquiries or data update requests, please write to us at <strong className="text-slate-900">{settings.email}</strong> or visit our office at {settings.officeAddress}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
