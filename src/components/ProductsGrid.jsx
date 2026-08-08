import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, CheckCircle2, ArrowUpRight, MessageSquare, Sparkles, Search, Server, ShieldCheck } from 'lucide-react';
import { getProducts } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProductsGrid({ limit, hideHeader = false }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { settings } = useAuth();

  const fallbackImages = [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
  ];

  const tags = ['All', 'Enterprise Management', 'Operations & LMS', 'Automation & CRM'];

  useEffect(() => {
    getProducts()
      .then(res => {
        if (res.data.success) {
          setProducts(res.data.data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter(prod => {
    const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (prod.shortDescription && prod.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (prod.description && prod.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedTag === 'All') return true;
    if (selectedTag === 'Enterprise Management') return prod.title.toLowerCase().includes('task') || prod.title.toLowerCase().includes('hospital') || prod.title.toLowerCase().includes('retail');
    if (selectedTag === 'Operations & LMS') return prod.title.toLowerCase().includes('lms') || prod.title.toLowerCase().includes('ticket');
    if (selectedTag === 'Automation & CRM') return prod.title.toLowerCase().includes('crm') || prod.title.toLowerCase().includes('manager');
    return true;
  });

  const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  const handleProductWhatsApp = (e, prodTitle) => {
    e.stopPropagation();
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Hello MOVENITI, I am interested in scheduling a live demo for your ${prodTitle} enterprise software solution.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section className={`bg-white relative overflow-hidden ${hideHeader ? 'py-12' : 'py-20 border-t border-slate-200/80'}`}>
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-sky-50/50 via-blue-50/30 to-indigo-50/50 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="w-full px-[3px] relative z-10">
        
        {/* Section Header (Hidden when hideHeader is true) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
              <Cpu className="w-3.5 h-3.5 text-blue-600" />
              <span>Digital Software Suite</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Enterprise Technology Platforms
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Proprietary digital software solutions engineered to eliminate operational bottlenecks, automate enterprise workflows, and empower teams.
            </p>
          </div>
        )}

        {/* Controls Bar: Tag Filter Buttons + Search Input (when not limited) */}
        {!limit && (
          <div className="mb-8 space-y-3 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
              
              {/* Filter Tags */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      selectedTag === tag
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Instant Search Bar */}
              <div className="relative w-full sm:w-60 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search software products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            {/* Status Indicator Bar */}
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-2">
              <span>Showing {displayedProducts.length} of {products.length} platforms</span>
              <span className="text-blue-600 font-bold flex items-center gap-1">
                <Server className="w-3.5 h-3.5" />
                <span>Deploy-Ready Systems</span>
              </span>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-96 rounded-3xl bg-slate-100 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-slate-200 max-w-md mx-auto space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto text-xl font-bold">
              ?
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">No Platforms Found</h3>
            <p className="text-xs text-slate-600">No software products matching "{searchQuery}" under {selectedTag}.</p>
            <button
              onClick={() => { setSelectedTag('All'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((prod, idx) => {
              const detailPath = `/products/${prod.slug || prod.id || prod._id}`;
              const fallbackImg = fallbackImages[idx % fallbackImages.length];

              return (
                <div
                  key={prod._id || prod.id || idx}
                  className="bg-white rounded-3xl border border-slate-200/90 hover:border-blue-400 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-xs hover:shadow-2xl hover:-translate-y-1.5"
                >
                  {/* Product Image Banner */}
                  <Link to={detailPath} className="relative h-48 overflow-hidden bg-slate-950 block group">
                    <img
                      src={prod.image || fallbackImg}
                      alt={prod.title}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                      onError={(e) => {
                        e.currentTarget.src = fallbackImg;
                      }}
                    />
                    {/* Gradient Overlay for Crisp Badges */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                    
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                      <span className="text-[10px] font-bold text-white bg-slate-900/85 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 shadow-xs uppercase tracking-wider">
                        SaaS Platform
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="text-xs font-bold text-white bg-slate-900/85 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 shadow-sm flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-sky-400" />
                        <span>Cloud Architecture</span>
                      </span>
                      <span className="text-[10px] uppercase font-extrabold text-emerald-300 bg-emerald-950/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-800/80 shadow-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Deploy Ready</span>
                      </span>
                    </div>
                  </Link>

                  {/* Product Content */}
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={detailPath}>
                        <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors mb-1.5 leading-snug">
                          {prod.title}
                        </h3>
                      </Link>

                      <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 font-normal">
                        {prod.shortDescription || prod.description}
                      </p>
                    </div>

                    {/* Features Checklist */}
                    {prod.features && prod.features.length > 0 && (
                      <div className="space-y-1.5 pt-2.5 border-t border-slate-100">
                        {prod.features.slice(0, 3).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer Buttons */}
                  <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-200/80 flex items-center justify-between">
                    <button
                      onClick={(e) => handleProductWhatsApp(e, prod.title)}
                      className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Request Demo</span>
                    </button>

                    <Link
                      to={detailPath}
                      className="flex items-center gap-1 text-xs font-extrabold text-slate-900 hover:text-blue-600 transition-colors group-hover:translate-x-1"
                    >
                      <span>Details</span>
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
