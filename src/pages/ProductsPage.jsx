import React from 'react';
import ProductsGrid from '../components/ProductsGrid';
import CTASection from '../components/CTASection';
import { Cpu, Sparkles, Server, ShieldCheck, Zap, Layers } from 'lucide-react';

export default function ProductsPage() {
  return (
    <div className="pt-20 bg-white min-h-screen">
      
      {/* Products SaaS Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/20 to-white pb-8 pt-2">
        {/* Ambient Glow Effects */}
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-blue-100/50 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-sky-100/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full px-[3px] text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span>Proprietary Enterprise Software Suite</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Digital Platforms Built for <span className="text-gradient-sky">Automated Operations</span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-normal">
            Turnkey enterprise software solutions engineered to streamline corporate workflows, automate team collaboration, manage clinical infrastructure, and power retail networks.
          </p>

          {/* SaaS Metrics Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto pt-4">
            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-blue-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-blue-600">99.9%</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Uptime SLA</div>
              <div className="text-[10px] text-slate-500 font-medium">Cloud SaaS Infrastructure</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-blue-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-slate-900">Multi-Tenant</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">SaaS & On-Prem</div>
              <div className="text-[10px] text-slate-500 font-medium">Flexible Deployment</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-blue-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-emerald-600">REST API</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">ERP Integration</div>
              <div className="text-[10px] text-slate-500 font-medium">SAP, Oracle & Custom</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-2xs text-center hover:border-blue-300 transition-all">
              <div className="text-xl sm:text-2xl font-black text-indigo-600">Zero-Delay</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Deploy Setup</div>
              <div className="text-[10px] text-slate-500 font-medium">Instant Provisioning</div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid Component with hideHeader */}
      <ProductsGrid hideHeader={true} />

      {/* Global CTA Section */}
      <CTASection />
    </div>
  );
}
