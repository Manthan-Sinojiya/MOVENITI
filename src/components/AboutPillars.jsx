import React from 'react';
import { Award, Users, Cpu, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AboutPillars() {
  const pillars = [
    {
      title: "12+ Years Recruitment Expertise",
      category: "Talent Acquisition",
      icon: Award,
      color: "from-blue-600 to-indigo-600",
      description: "Proven headhunting and candidate evaluation track record across leadership, technology, and operational roles.",
      points: [
        "Specialized headhunting & leadership recruitment",
        "Rigorous technical & culture-fit evaluation",
        "High placement retention & satisfaction"
      ]
    },
    {
      title: "Flexible Staffing Solutions",
      category: "Workforce Deployments",
      icon: Users,
      color: "from-sky-600 to-cyan-600",
      description: "Agile contractual staffing, project-based workforce deployment, and complete NATS/NAPS compliance administration.",
      points: [
        "Temporary & permanent staffing pipelines",
        "End-to-end statutory payroll compliance",
        "Apprenticeship scheme (NATS/NAPS) management"
      ]
    },
    {
      title: "Custom Enterprise Software & DMS",
      category: "Digital Technology",
      icon: Cpu,
      color: "from-emerald-600 to-teal-600",
      description: "Designing modern web portals, task managers, document management systems (DMS), and automated CRM platforms.",
      points: [
        "React & Next.js modern web applications",
        "Document Management & CRM Systems",
        "Tailored software engineering for growth"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="w-full px-[3px] relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Operational Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Built on Three Strategic Pillars
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Combining domain knowledge, compliant staffing operations, and modern software engineering.
          </p>
        </div>

        {/* Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-card-light rounded-3xl p-8 border border-slate-200 hover:border-sky-400 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300 shadow-xs">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {pillar.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    {pillar.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-sky-600">
                  <span>Pillar 0{idx + 1}</span>
                  <span>MOVENITI Core</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
