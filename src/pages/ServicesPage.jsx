import React from 'react';
import ServicesGrid from '../components/ServicesGrid';
import CTASection from '../components/CTASection';
import { Sparkles, ShieldCheck, Users, Clock, Award } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="pt-20 bg-white min-h-screen">
      
      {/* Services Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-sky-50/30 to-white pb-8 pt-2">
        {/* Subtle Background Lighting Blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-200/30 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-100/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full px-[3px] text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>Corporate Solutions & SLA Offerings</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Services Tailored for <span className="text-gradient-sky">Enterprise Excellence</span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-normal">
            Explore our end-to-end Talent Acquisition, Contractual Staffing, Statutory NATS/NAPS Apprenticeship Management, and Custom Digital Engineering solutions.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto pt-4">
            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-sky-600">100%</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Statutory Compliant</div>
              <div className="text-[10px] text-slate-500 font-medium">ESI, PF & NAPS/NATS</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-slate-900">48-72h</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Deployment SLA</div>
              <div className="text-[10px] text-slate-500 font-medium">Rapid Headhunting</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-emerald-600">19+</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Corporate Partners</div>
              <div className="text-[10px] text-slate-500 font-medium">Fortune 500 & Tech</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-blue-600">Pan-India</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Reach & Scale</div>
              <div className="text-[10px] text-slate-500 font-medium">All Industrial Hubs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid Component with hideHeader */}
      <ServicesGrid hideHeader={true} />

      {/* Global CTA Section */}
      <CTASection />
    </div>
  );
}
