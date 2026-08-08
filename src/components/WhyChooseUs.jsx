import React from 'react';
import { Award, Zap, ShieldCheck, Headphones, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "12+ Years Proven Recruitment Legacy",
      description: "Deep headhunting insights and candidate networks developed over a decade of industry operations.",
      icon: Award,
    },
    {
      title: "Full NATS / NAPS Compliance Expertise",
      description: "Government-approved apprenticeship scheme filing, portal administration, and stipend claims management.",
      icon: ShieldCheck,
    },
    {
      title: "End-to-End Technology Engineering",
      description: "In-house software team building web applications, custom CRM platforms, and task managers.",
      icon: Zap,
    },
    {
      title: "Dedicated Account Support",
      description: "Single point of contact for corporate client onboarding, compliance auditing, and emergency staffing.",
      icon: Headphones,
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="w-full px-[3px]">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Competitive Edge</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Why Enterprise Leaders Choose MOVENITI
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              We eliminate traditional staffing friction by combining talent acquisition expertise with dedicated modern software platforms.
            </p>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-bold text-slate-900">Official Government Registration</div>
              <div className="text-xs text-slate-600 font-mono">UDYAM-UP-28-0233774</div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="p-7 rounded-3xl bg-white border border-slate-200 hover:border-sky-400 hover:shadow-md transition-all space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
