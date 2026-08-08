import React, { useState, useEffect } from 'react';
import ClientMarquee from '../components/ClientMarquee';
import CTASection from '../components/CTASection';
import { Building2, Search, CheckCircle2, ShieldCheck, Users, Globe, Award, Sparkles } from 'lucide-react';
import { getOrganizations } from '../services/api';

export default function ClientsPage() {
  const [organizations, setOrganizations] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const fallbackOrgs = [
    { id: '1', name: "Tata Consultancy Services", category: "IT & Tech" },
    { id: '2', name: "Infosys Technologies", category: "Software Services" },
    { id: '3', name: "Wipro Digital", category: "Enterprise Services" },
    { id: '4', name: "HCLTech", category: "Global Technology" },
    { id: '5', name: "Maruti Suzuki India", category: "Automotive" },
    { id: '6', name: "Mahindra & Mahindra", category: "Manufacturing" },
    { id: '7', name: "L&T Engineering", category: "Infrastructure" },
    { id: '8', name: "Reliance Industries", category: "Conglomerate" },
    { id: '9', name: "ICICI Bank", category: "BFSI & Banking" },
    { id: '10', name: "HDFC Bank", category: "Financial Services" },
    { id: '11', name: "Apollo Hospitals", category: "Healthcare" },
    { id: '12', name: "Sun Pharma", category: "Pharmaceuticals" },
    { id: '13', name: "Avenue Supermarts (DMart)", category: "Retail" },
    { id: '14', name: "DLF Cybercity", category: "Real Estate" },
    { id: '15', name: "Hero MotoCorp", category: "Automotive" },
    { id: '16', name: "Tech Mahindra", category: "IT & Tech" },
    { id: '17', name: "Bajaj Auto", category: "Manufacturing" },
    { id: '18', name: "Godrej Group", category: "Conglomerate" },
    { id: '19', name: "Larsen & Toubro Infotech", category: "IT & Tech" }
  ];

  useEffect(() => {
    getOrganizations()
      .then(res => {
        if (res.data.success && res.data.data.length > 0) {
          setOrganizations(res.data.data);
        } else {
          setOrganizations(fallbackOrgs);
        }
      })
      .catch(err => {
        console.error(err);
        setOrganizations(fallbackOrgs);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', 'IT & Tech', 'Manufacturing', 'BFSI & Banking', 'Healthcare', 'Retail'];

  const filteredOrgs = organizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(search.toLowerCase()) ||
      (org.category && org.category.toLowerCase().includes(search.toLowerCase()));
    
    if (selectedCategory === 'All') return matchesSearch;
    const matchesCategory = org.category && org.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 bg-white min-h-screen">
      
      {/* Header Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-sky-50/20 to-white pb-12 pt-4">
        {/* Glow Lighting */}
        <div className="absolute top-0 right-1/3 w-[450px] h-[300px] bg-sky-200/30 rounded-full blur-[130px] pointer-events-none" />

        <div className="w-full px-[3px] text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Building2 className="w-4 h-4 text-sky-600" />
            <span>Corporate Client Portfolio</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Trusted by <span className="text-gradient-sky">Industry Leaders</span> & Global Giants
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            Over 12+ years, MOVENITI has partnered with 19+ market leaders, global technology leaders, government bodies, and enterprise organizations across diverse sectors.
          </p>

          {/* Stats Summary Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6">
            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-sky-600">19+</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Enterprise Clients</div>
              <div className="text-[10px] text-slate-500 font-medium">Pan-India Network</div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-slate-900">12+ Yrs</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Proven Track Record</div>
              <div className="text-[10px] text-slate-500 font-medium">Domain Excellence</div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600">100%</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Statutory Compliant</div>
              <div className="text-[10px] text-slate-500 font-medium">Zero Compliance Gap</div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xs text-center hover:border-sky-300 transition-all">
              <div className="text-2xl sm:text-3xl font-black text-blue-600">5,000+</div>
              <div className="text-xs font-bold text-slate-700 mt-0.5">Personnel Staffed</div>
              <div className="text-[10px] text-slate-500 font-medium">Tech & Contractual</div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Infinite Client Marquee */}
      <ClientMarquee />

      {/* Grid Portfolio Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="w-full px-[3px]">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Enterprise Clients & Corporate Partners</h2>
              <p className="text-xs text-slate-500 mt-1">Showing {filteredOrgs.length} of {organizations.length} verified client organizations</p>
            </div>

            {/* Category Filter + Search filter */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 overflow-x-auto max-w-full shadow-2xs">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors shrink-0 cursor-pointer ${
                      selectedCategory === cat ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search client organization..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors shadow-2xs font-medium"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="h-32 rounded-2xl bg-slate-200 animate-pulse border border-slate-300" />
              ))}
            </div>
          ) : filteredOrgs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 max-w-md mx-auto space-y-3">
              <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto text-xl font-bold">
                ?
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">No Clients Found</h3>
              <p className="text-xs text-slate-600">No organizations matching "{search}" in {selectedCategory}.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearch(''); }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredOrgs.map((org, idx) => (
                <div
                  key={org._id || org.id || idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/90 hover:border-sky-400 transition-all duration-300 flex flex-col justify-between group shadow-2xs hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white flex items-center justify-center font-black text-base shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      {org.logoText || (org.name ? org.name.charAt(0) : 'M')}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-sky-600 transition-colors line-clamp-1">
                        {org.name}
                      </h3>
                      <span className="inline-block mt-0.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                        {org.category || 'Enterprise Client'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Verified Partner</span>
                    </span>
                    <span className="font-mono text-slate-400 font-bold">#{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Corporate Trust & Value Pillars */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="w-full px-[3px]">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
              <span>Why Enterprise Leaders Choose MOVENITI</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Delivering Unmatched Reliability & Scale
            </h2>
            <p className="text-slate-600 text-sm">
              Built on 12+ years of statutory compliance, dedicated SLA account management, and deep domain expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3 hover:border-sky-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold border border-sky-200">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">100% Statutory Adherence</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Full compliance with PF, ESI, Factory Acts, NATS & NAPS apprenticeship schemes with transparent digital audit trails.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3 hover:border-sky-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold border border-blue-200">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Dedicated SLA Account Pods</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Single-point-of-contact account managers overseeing onboarding, billing, performance metrics, and escalation management.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3 hover:border-sky-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold border border-emerald-200">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Pan-India Footprint</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Seamless multi-location deployment capabilities covering tier-1 metropolises, manufacturing corridors, and IT hubs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3 hover:border-sky-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold border border-indigo-200">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Zero SLA Penalties</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Consistent 99.8% retention and turnaround rate across IT, Manufacturing, Healthcare, and Financial services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global CTA */}
      <CTASection />
    </div>
  );
}

