import React, { useState } from 'react';
import IndustriesSection from '../components/IndustriesSection';
import CTASection from '../components/CTASection';
import { 
  Building, Code, Factory, HeartPulse, ShieldCheck, ShoppingCart, 
  CheckCircle2, ArrowRight, Sparkles, GraduationCap, Server
} from 'lucide-react';

export default function IndustriesPage() {
  const [activeTab, setActiveTab] = useState(0);

  const detailedSectors = [
    {
      id: "it",
      title: "IT & Software Development",
      icon: Code,
      badge: "High Demand",
      stats: "5,000+ Placements",
      sla: "24-48 Hours SLA",
      description: "Providing high-impact engineering talent, cloud solution architects, DevOps engineers, and custom enterprise software development.",
      highlights: [
        "Full-Stack Web & Mobile Engineering Talent",
        "Cloud Infrastructure & DevOps Automation",
        "AI/ML & Data Engineering Solutions",
        "Dedicated Off-shore Tech Pods & Staff Augmentation"
      ]
    },
    {
      id: "manufacturing",
      title: "Manufacturing & Industrial",
      icon: Factory,
      badge: "Core Sector",
      stats: "4,200+ NAPS/NATS Apprentices",
      sla: "48-72 Hours SLA",
      description: "Turnkey workforce solutions, National Apprenticeship Promotion Scheme (NAPS/NATS) administration, and plant safety personnel.",
      highlights: [
        "NAPS & NATS Govt Scheme Administration & 100% Subsidy Claims",
        "Plant Machine Operators & Assembly Technicians",
        "ISO Quality Assurance & Industrial Safety Officers",
        "Contractual Statutory Staffing across Industrial Hubs"
      ]
    },
    {
      id: "healthcare",
      title: "Healthcare & Lifesciences",
      icon: HeartPulse,
      badge: "Specialized",
      stats: "1,500+ Healthcare Professionals",
      sla: "24 Hours Shift SLA",
      description: "Certified clinical personnel, hospital administration staff, Hospital Information System (HIS) deployment, and pharmacy inventory platforms.",
      highlights: [
        "NABH-Aligned Nurse & Medical Lab Specialist Placement",
        "Hospital ERP & Patient Electronic Health Record Systems",
        "Pharma Field Sales Executive & Clinical Trial Recruitment",
        "Statutory Compliance & DISHA Data Security Alignment"
      ]
    },
    {
      id: "bfsi",
      title: "BFSI & Banking Services",
      icon: ShieldCheck,
      badge: "Financial Grade",
      stats: "2,800+ Operations Personnel",
      sla: "48 Hours SLA",
      description: "Statutory compliant financial staffing, back-office operations execution, loan processing teams, and custom audit management software.",
      highlights: [
        "Risk Analyst & Compliance Officer Talent Sourcing",
        "KYC Verification & High-Volume Operations Teams",
        "Automated Banking Ticketing & Document Workflow Systems",
        "Strict Criminological Background Verification Protocols"
      ]
    },
    {
      id: "retail",
      title: "Retail, FMCG & Logistics",
      icon: ShoppingCart,
      badge: "High Growth",
      stats: "3,500+ Retail Associates",
      sla: "36 Hours SLA",
      description: "Point of Sale (POS) retail software, store manager staffing, inventory auditing, logistics associates, and supply chain automation.",
      highlights: [
        "Turnkey Retail Management POS software with real-time stock sync",
        "Store Managers, Cashiers & Warehouse Logistics Associates",
        "Seasonal surge staffing for festive sales & new store launches",
        "Pan-India retail footprint coverage across Tier-1, 2, and 3 cities"
      ]
    },
    {
      id: "education",
      title: "Education & EdTech",
      icon: GraduationCap,
      badge: "Emerging",
      stats: "1,200+ Educators & Tech Staff",
      sla: "48 Hours SLA",
      description: "Custom Learning Management Systems (LMS), academic faculty hiring, institutional software, and skill development schemes.",
      highlights: [
        "Cloud-based LMS platform with video lectures & automated quizzes",
        "Academic Coordinators, Subject Matter Experts & STEM Trainers",
        "Skilling & Apprenticeship initiative implementation (NAPS/NATS)",
        "Automated student enrollment & fee management system"
      ]
    }
  ];

  return (
    <div className="pt-28 bg-white min-h-screen">
      
      {/* Industries Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-sky-50/20 to-white pb-12 pt-4">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-[480px] h-[300px] bg-sky-200/30 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full px-[3px] text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Building className="w-4 h-4 text-sky-600" />
            <span>Multi-Domain Expertise</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Powering Key <span className="text-gradient-sky">Economic Verticals</span> Across India
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            MOVENITI provides domain-specific staffing, NAPS/NATS apprenticeship execution, and specialized software solutions customized for India's fastest-growing industrial sectors.
          </p>

          {/* Quick Domain Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6">
            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-sky-600">6 Main</div>
              <div className="text-xs font-bold text-slate-700 mt-1">Core Verticals</div>
              <div className="text-[10px] text-slate-500 font-medium">Deep Domain Knowledge</div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-slate-900">16,000+</div>
              <div className="text-xs font-bold text-slate-700 mt-1">Total Placements</div>
              <div className="text-[10px] text-slate-500 font-medium">Across All Sectors</div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600">NAPS / NATS</div>
              <div className="text-xs font-bold text-slate-700 mt-1">Govt Approved</div>
              <div className="text-[10px] text-slate-500 font-medium">100% Subsidy Claim</div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600">24-48h</div>
              <div className="text-xs font-bold text-slate-700 mt-1">SLA Turnaround</div>
              <div className="text-[10px] text-slate-500 font-medium">Rapid Sector Deployment</div>
            </div>
          </div>
        </div>
      </div>

      {/* Industries Section Grid */}
      <IndustriesSection />

      {/* Sector Spotlight Interactive Breakdown */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="w-full px-[3px]">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Deep Domain Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Sector-Specific Service Matrix
            </h2>
            <p className="text-slate-600 text-sm">
              Click on any sector below to inspect specialized workforce solutions, software capabilities, and deployment metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sector Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {detailedSectors.map((sec, idx) => {
                const IconComp = sec.icon;
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-[1.02]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                        isActive ? 'bg-sky-500 text-white' : 'bg-slate-100 text-sky-600 border border-slate-200'
                      }`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm leading-snug">{sec.title}</h3>
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-sky-300' : 'text-slate-500'}`}>
                          {sec.badge}
                        </span>
                      </div>
                    </div>

                    <ArrowRight className={`w-4 h-4 transition-transform ${isActive ? 'text-sky-400 translate-x-1' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Active Tab Detail Display */}
            <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-black shadow-md">
                    {React.createElement(detailedSectors[activeTab].icon, { className: "w-6 h-6" })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">
                      {detailedSectors[activeTab].title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-200">
                        {detailedSectors[activeTab].stats}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                        {detailedSectors[activeTab].sla}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-slate-700 text-sm leading-relaxed font-normal">
                {detailedSectors[activeTab].description}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider">Key Sector Capabilities & Deliverables:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {detailedSectors[activeTab].highlights.map((item, hIdx) => (
                    <div key={hIdx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                      <span className="text-xs font-bold text-slate-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Global CTA Section */}
      <CTASection />
    </div>
  );
}
