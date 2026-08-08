import React, { useState, useEffect } from 'react';
import { Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import { getOrganizations } from '../services/api';
import ParticleNetworkBackground from './ParticleNetworkBackground';

export default function ClientMarquee() {
  const [orgs, setOrgs] = useState([]);

  useEffect(() => {
    getOrganizations()
      .then(res => {
        if (res.data.success) {
          setOrgs(res.data.data);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const defaultOrgs = [
    { name: "Tata Consultancy Services", category: "IT & Tech" },
    { name: "Infosys Technologies", category: "Software Services" },
    { name: "Wipro Digital", category: "Enterprise Services" },
    { name: "HCLTech", category: "Global Technology" },
    { name: "Maruti Suzuki India", category: "Automotive" },
    { name: "Mahindra & Mahindra", category: "Manufacturing" },
    { name: "L&T Engineering", category: "Infrastructure" },
    { name: "Reliance Industries", category: "Conglomerate" },
    { name: "ICICI Bank", category: "BFSI & Banking" },
    { name: "HDFC Bank", category: "Financial Services" },
  ];

  const displayList = orgs.length > 0 ? orgs : defaultOrgs;
  const marqueeList = [...displayList, ...displayList, ...displayList];

  return (
    <section className="py-20 bg-slate-50/90 border-y border-slate-200/90 relative overflow-hidden">
      {/* Dynamic Constellation Particle Network Background */}
      <ParticleNetworkBackground />

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-pattern-light opacity-40 pointer-events-none" />

      <div className="w-full px-[3px] mb-12 text-center space-y-3 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-800 text-xs font-extrabold uppercase tracking-wider border border-sky-200 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>Enterprise Client Portfolio</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Trusted by 19+ Global Enterprises & Industry Leaders
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          Delivering long-term recruitment, contractual staffing, and enterprise digital software partnerships.
        </p>
      </div>

      {/* Marquee Container with Edge Fades */}
      <div className="relative w-full overflow-hidden flex items-center group py-2">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent z-20 pointer-events-none" />

        <div className="flex gap-4 animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused] py-2">
          {marqueeList.map((org, index) => {
            const letter = org.logoText || (org.name ? org.name.charAt(0) : 'M');
            return (
              <div
                key={index}
                className="inline-flex items-center gap-3.5 px-6 py-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-sky-400 hover:shadow-lg transition-all shrink-0 cursor-pointer hover:scale-105"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-black text-sm shadow-sm shrink-0">
                  {letter}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{org.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
                    {org.category || 'Enterprise Client'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
