import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Briefcase, Award, GraduationCap, Building2, Code, Home, 
  ArrowUpRight, CheckCircle2, MessageSquare, Sparkles, Search, Filter, ShieldCheck
} from 'lucide-react';
import { getServices } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ServicesGrid({ limit, hideHeader = false }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { settings } = useAuth();

  const iconMap = {
    Users,
    Briefcase,
    Award,
    GraduationCap,
    Building2,
    Code,
    Home
  };

  const defaultServiceImages = [
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  ];

  const categories = ['All', 'Talent & Staffing', 'Apprenticeships & Schemes', 'Digital Engineering'];

  useEffect(() => {
    getServices()
      .then(res => {
        if (res.data.success) {
          setServices(res.data.data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (service.shortDescription && service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (service.description && service.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (activeCategory === 'All') return true;
    if (activeCategory === 'Talent & Staffing') return service.title.toLowerCase().includes('recruitment') || service.title.toLowerCase().includes('staffing') || service.title.toLowerCase().includes('talent');
    if (activeCategory === 'Apprenticeships & Schemes') return service.title.toLowerCase().includes('nats') || service.title.toLowerCase().includes('naps') || service.title.toLowerCase().includes('training') || service.title.toLowerCase().includes('upskilling');
    if (activeCategory === 'Digital Engineering') return service.title.toLowerCase().includes('software') || service.title.toLowerCase().includes('tech') || service.title.toLowerCase().includes('dms');
    return true;
  });

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  const handleServiceWhatsApp = (e, serviceTitle) => {
    e.stopPropagation();
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Hello MOVENITI, I am interested in ${serviceTitle} services. Please share detailed SLA specifications.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section className={`bg-slate-50 relative overflow-hidden ${hideHeader ? 'py-12' : 'py-20'}`}>
      {/* Background Subtle Gradient Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="w-full px-[3px] relative z-10">
        
        {/* Section Header (Hidden when hideHeader is true) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Core Enterprise Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Comprehensive Corporate Solutions
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              From executive talent headhunting and contractual staffing to statutory NATS/NAPS schemes and custom enterprise software development.
            </p>
          </div>
        )}

        {/* Controls Bar: Category Filter Pills + Search Bar (when not limited) */}
        {!limit && (
          <div className="mb-8 space-y-3 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
              
              {/* Category Pills */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-60 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Status Bar */}
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-2">
              <span>Showing {displayedServices.length} of {services.length} services</span>
              <span className="text-sky-600 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Verified SLAs</span>
              </span>
            </div>
          </div>
        )}

        {/* Services Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="h-96 rounded-3xl bg-slate-200/80 animate-pulse border border-slate-300" />
            ))}
          </div>
        ) : displayedServices.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 max-w-md mx-auto space-y-3">
            <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto text-xl font-bold">
              ?
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">No Services Found</h3>
            <p className="text-xs text-slate-600">No corporate services matching "{searchQuery}" under {activeCategory}.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedServices.map((service, index) => {
              const IconComp = iconMap[service.icon] || Briefcase;
              const formattedNumber = String(index + 1).padStart(2, '0');
              const detailPath = `/services/${service.slug || service.id || service._id}`;
              const imgUrl = service.image || defaultServiceImages[index % defaultServiceImages.length];

              return (
                <div
                  key={service._id || service.id || index}
                  className="bg-white rounded-3xl border border-slate-200/90 hover:border-sky-400 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-1.5"
                >
                  {/* Top Image Banner */}
                  <Link to={detailPath} className="relative h-48 overflow-hidden bg-slate-950 block group">
                    <img
                      src={imgUrl}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      onError={(e) => {
                        e.currentTarget.src = defaultServiceImages[index % defaultServiceImages.length];
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                    
                    {/* Floating Icon Pill */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-200 shadow-md">
                      <div className="w-7 h-7 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-200">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                        Solution #{formattedNumber}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-10">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900/85 backdrop-blur-md border border-white/20 text-sky-300 text-[10px] font-bold uppercase tracking-wider">
                        Verified SLA
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-4 z-10 text-4xl font-black text-white/25 select-none font-mono">
                      {formattedNumber}
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={detailPath}>
                        <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors mb-1.5 leading-snug">
                          {service.title}
                        </h3>
                      </Link>

                      <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 font-normal">
                        {service.shortDescription || service.description}
                      </p>
                    </div>

                    {/* Features List */}
                    {service.features && service.features.length > 0 && (
                      <div className="space-y-1.5 pt-2.5 border-t border-slate-100">
                        {service.features.slice(0, 3).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-200/80 flex items-center justify-between">
                    <button
                      onClick={(e) => handleServiceWhatsApp(e, service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WhatsApp Inquiry</span>
                    </button>

                    <Link
                      to={detailPath}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-900 hover:text-sky-600 transition-colors group-hover:translate-x-1"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
