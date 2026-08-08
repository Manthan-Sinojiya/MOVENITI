import React from 'react';
import { Cpu, ShieldCheck, Factory, HeartPulse, ShoppingCart, Building, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IndustriesSection() {
  const industries = [
    { 
      title: "IT & Software Services", 
      icon: Cpu, 
      tag: "High Demand", 
      color: "bg-sky-50 text-sky-600 border-sky-200",
      desc: "Architects, Full-Stack Developers, Cloud Engineers & Proprietary Software Systems."
    },
    { 
      title: "Automotive & Manufacturing", 
      icon: Factory, 
      tag: "Core Sector", 
      color: "bg-blue-50 text-blue-600 border-blue-200",
      desc: "Contractual Plant Staffing, Apprenticeship Administration (NATS/NAPS) & Quality Engineers."
    },
    { 
      title: "Healthcare & Pharma", 
      icon: HeartPulse, 
      tag: "Specialized", 
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
      desc: "Specialized Clinical Staffing, Compliance Systems & Hospital Management ERPs."
    },
    { 
      title: "BFSI & Banking Services", 
      icon: ShieldCheck, 
      tag: "Enterprise", 
      color: "bg-indigo-50 text-indigo-600 border-indigo-200",
      desc: "Financial Analysts, Statutory Compliance Talent & Secure Document Systems."
    },
    { 
      title: "Retail & E-Commerce", 
      icon: ShoppingCart, 
      tag: "Growth Tech", 
      color: "bg-cyan-50 text-cyan-600 border-cyan-200",
      desc: "Supply Chain Staffing, Store Managers & Retail ERP Software Solutions."
    },
    { 
      title: "Real Estate & Infra", 
      icon: Building, 
      tag: "PropTech", 
      color: "bg-amber-50 text-amber-600 border-amber-200",
      desc: "Project Managers, Site Engineering Talent & Asset Tracking Platforms."
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-200/80 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-sky-100/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full px-[3px] relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Globe className="w-3.5 h-3.5 text-sky-600" />
            <span>Market Verticals</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Industries We Empower
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Delivering domain-specific talent pipelines, statutory apprenticeship schemes, and enterprise software architectures across key corporate sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, idx) => {
            const IconComp = ind.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-sky-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl ${ind.color} flex items-center justify-center border shadow-xs group-hover:scale-110 transition-transform`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                      {ind.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
                    {ind.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {ind.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:text-sky-700">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600" />
                    <span>Tailored Services</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-400 group-hover:text-sky-600" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
