import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Award, Building2, Layers, Cpu } from 'lucide-react';

export default function TrustStats() {
  const { settings } = useAuth();
  
  const statsList = settings.stats || [
    { label: "Talent Acquisition Leadership", value: "12+", suffix: "Years" },
    { label: "Organizations Catered To", value: "19+", suffix: "Clients" },
    { label: "Core Services Delivered", value: "7+", suffix: "Solutions" },
    { label: "Technology Platforms", value: "6+", suffix: "Products" }
  ];

  const icons = [Award, Building2, Layers, Cpu];

  return (
    <section className="bg-slate-100/70 border-y border-slate-200/80 py-20 relative overflow-hidden">
      <div className="w-full px-[3px] relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <div 
                key={idx}
                className="glass-card-light p-6 rounded-2xl border border-slate-200 flex items-center gap-4 transition-all duration-300 group"
              >
                <div className="w-13 h-13 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:scale-110 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300 shrink-0 shadow-xs">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight group-hover:text-sky-600 transition-colors">
                      {stat.value}
                    </span>
                    {stat.suffix && <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">{stat.suffix}</span>}
                  </div>
                  <p className="text-xs text-slate-600 font-semibold mt-1 leading-snug">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
