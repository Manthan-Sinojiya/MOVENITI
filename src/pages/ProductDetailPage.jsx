import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug, getProducts } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Cpu, CheckCircle2, ArrowRight, ArrowLeft, MessageSquare, 
  Sparkles, ShieldCheck, Server, Layers, Code, Check, HelpCircle, ChevronDown, PhoneCall,
  Lock, Zap, Globe, Database, Share2, Star, CheckSquare, Activity
} from 'lucide-react';
import gsap from 'gsap';
import CTASection from '../components/CTASection';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { settings } = useAuth();
  const [product, setProduct] = useState(null);
  const [otherProducts, setOtherProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const heroRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError(null);

    Promise.all([
      getProductBySlug(slug),
      getProducts()
    ])
      .then(([resProd, resAll]) => {
        if (resProd.data.success) {
          const productData = resProd.data.data;
          setProduct(productData);

          // SEO Optimization: Update Title, Meta Description & JSON-LD Schema
          const pageTitle = `${productData.title} | Enterprise SaaS & Digital Software - MOVENITI`;
          document.title = pageTitle;

          // Update Meta Description
          const metaDesc = document.querySelector('meta[name="description"]');
          const metaContent = productData.shortDescription || productData.description || `MOVENITI ${productData.title} - Enterprise software platform with 99.9% uptime SLA, REST API integration, and flexible SaaS/On-Premise deployment.`;
          if (metaDesc) {
            metaDesc.setAttribute('content', metaContent.substring(0, 160));
          }

          // Inject Structured Data (JSON-LD) for SoftwareApplication & SEO Rich Snippets
          const schemaScriptId = 'product-json-ld';
          let existingScript = document.getElementById(schemaScriptId);
          if (!existingScript) {
            existingScript = document.createElement('script');
            existingScript.id = schemaScriptId;
            existingScript.type = 'application/ld+json';
            document.head.appendChild(existingScript);
          }

          const jsonLdData = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": productData.title,
            "description": productData.shortDescription || productData.description,
            "applicationCategory": productData.category || "BusinessApplication",
            "operatingSystem": "All modern browsers, Cloud, On-Premise Datacenter",
            "author": {
              "@type": "Organization",
              "name": "MOVENITI",
              "url": "https://moveniti.com"
            },
            "offers": {
              "@type": "Offer",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            }
          };

          existingScript.textContent = JSON.stringify(jsonLdData);
        } else {
          setError('Product details not found');
        }

        if (resAll.data.success) {
          setOtherProducts(resAll.data.data.filter(p => p.slug !== slug && p.id !== slug && p._id !== slug));
        }
      })
      .catch(() => setError('Unable to load product details.'))
      .finally(() => setLoading(false));

    return () => {
      // Clean up JSON-LD script on unmount
      const script = document.getElementById('product-json-ld');
      if (script) script.remove();
    };
  }, [slug]);

  // GSAP Animations
  useEffect(() => {
    if (product && heroRef.current && detailsRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(heroRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );

        gsap.fromTo(detailsRef.current.children,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out', delay: 0.2 }
        );
      });
      return () => ctx.revert();
    }
  }, [product]);

  const handleWhatsAppDemo = () => {
    if (!product) return;
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Hello MOVENITI Software Solutions Team,\n\nI would like to request a live demo & technical walkthrough for: "${product.title}".\n\nPlease connect me with an enterprise solution architect.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.title,
        text: product?.shortDescription,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 bg-white min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 font-bold text-xs uppercase tracking-wider">Loading Product Architecture & Specifications...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-32 pb-24 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md px-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center mx-auto text-2xl font-bold">
            !
          </div>
          <h2 className="text-2xl font-black text-slate-900">Software Product Not Found</h2>
          <p className="text-slate-600 text-sm">The requested enterprise software product could not be located.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-md hover:bg-slate-800 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Software Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const faqs = [
    {
      q: `Can ${product.title} be deployed on custom corporate servers?`,
      a: "Yes. Our platforms support both managed multi-tenant Cloud SaaS deployment and private on-premise installation within your corporate datacenter or AWS/Azure cloud infrastructure."
    },
    {
      q: "Does this platform integrate with existing ERP or Document Management systems?",
      a: "Absolutely. We offer complete RESTful API integrations and Webhooks to synchronize seamlessly with SAP, Oracle, Tally, or custom document repositories."
    },
    {
      q: "What technical support and SLA terms are provided?",
      a: "Enterprise licenses include dedicated technical account managers, 24/7 system health monitoring, regular security patches, and guaranteed 99.9% uptime SLAs."
    },
    {
      q: "How is data security and encryption handled?",
      a: "All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We enforce strict Role-Based Access Control (RBAC) and audit logging for enterprise compliance."
    }
  ];

  return (
    <article className="pt-24 pb-20 bg-white min-h-screen">
      
      {/* Top Breadcrumb & SEO Navigation Bar */}
      <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3.5 mb-8">
        <div className="w-full px-[3px] flex items-center justify-between gap-4">
          <ol className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto list-none">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors shrink-0">Home</Link>
            </li>
            <li className="text-slate-300">/</li>
            <li>
              <Link to="/products" className="hover:text-blue-600 transition-colors shrink-0">Products</Link>
            </li>
            <li className="text-slate-300">/</li>
            <li className="text-slate-900 font-bold truncate max-w-[200px] sm:max-w-none" aria-current="page">
              {product.title}
            </li>
          </ol>

          <button
            onClick={handleShareLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 px-3 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs transition-all cursor-pointer"
            title="Share this product page"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </nav>

      {/* World-Class Enterprise SaaS Hero Header */}
      <header ref={heroRef} className="w-full px-[3px] mb-12">
        <div className="rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl relative overflow-hidden bg-gradient-to-br from-white via-blue-50/50 to-sky-50/30 text-slate-900">
          
          {/* Ambient Glowing Effect */}
          <div className="absolute top-0 right-1/4 w-[460px] h-[300px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-6">
              
              {/* Category Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-xs font-extrabold uppercase tracking-wider">
                  <Cpu className="w-3.5 h-3.5 text-blue-600" />
                  <span>{product.category || 'Enterprise Tech Platform'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Deploy Ready Engine</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                  <Server className="w-3.5 h-3.5 text-slate-500" />
                  <span>Cloud SaaS / On-Prem</span>
                </span>
              </div>

              {/* Product Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                {product.title}
              </h1>

              {/* Short Description */}
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                {product.shortDescription || product.description}
              </p>

              {/* Quick Tech Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-xl">
                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-blue-600">99.9%</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Uptime SLA</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-emerald-600">REST API</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Integration</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-slate-900">AES-256</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Encryption</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-sky-600">24/7</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Tech Support</div>
                </div>
              </div>

              {/* Call-To-Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-3">
                <button
                  onClick={handleWhatsAppDemo}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Request Live Demo via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm transition-all text-center shadow-md hover:scale-105 active:scale-95"
                >
                  Inquire Enterprise License
                </Link>
              </div>

            </div>

            {/* Right Interactive Image Visual */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border-2 border-slate-200 shadow-2xl bg-white relative group">
                <img
                  src={product.image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"}
                  alt={`${product.title} enterprise software architecture dashboard`}
                  className="w-full h-64 sm:h-84 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900 shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live Enterprise Engine</span>
                  </div>
                  <span className="text-blue-600 font-extrabold">{product.category || 'Software Platform'}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Details Area & Sticky Sidebar Grid */}
      <div ref={detailsRef} className="w-full px-[3px] mb-20">
        
        {/* Navigation Tabs Bar for Technical Deep-Dive */}
        <div className="flex items-center gap-2 border-b border-slate-200 mb-8 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Architecture Overview
          </button>

          <button
            onClick={() => setActiveTab('modules')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'modules'
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Core Software Modules ({product.features?.length || 0})
          </button>

          <button
            onClick={() => setActiveTab('deployment')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'deployment'
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Deployment & Security
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'faqs'
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Technical FAQs
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Column */}
          <main className="lg:col-span-8 space-y-8">
            
            {/* System Architecture Overview */}
            {(activeTab === 'overview' || activeTab === 'all') && (
              <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      Product Architecture & System Specifications
                    </h2>
                    <p className="text-xs text-slate-500">Comprehensive overview of software engine capabilities</p>
                  </div>
                </div>

                <div className="text-slate-600 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line font-normal">
                  {product.fullDescription || product.description}
                </div>

                {/* Key Technology Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <Database className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase">Scalable Database Engine</h4>
                      <p className="text-xs text-slate-600 mt-0.5">High throughput query execution with real-time indexing & replication.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <Lock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase">Bank-Grade Encryption</h4>
                      <p className="text-xs text-slate-600 mt-0.5">AES-256 data protection with role-based access tokens & audit trails.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Core Software Modules & Features Grid */}
            {product.features && product.features.length > 0 && (
              <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      Included Modules & Core Software Features
                    </h2>
                    <p className="text-xs text-slate-500">Every module included in the enterprise software license</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition-all flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Deployment & Integration Options Matrix */}
            <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Deployment & Integration Matrix
              </h2>
              <p className="text-xs text-slate-500 -mt-4">Flexible deployment modes tailored for enterprise infrastructure</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-blue-300 transition-all">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                    <Server className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Managed Cloud SaaS</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">High availability multi-tenant cloud hosting with automated daily backups & 99.9% SLA.</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-blue-300 transition-all">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm">On-Premise Server</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Direct installation inside your corporate datacenter or private AWS/Azure cloud cluster.</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-blue-300 transition-all">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                    <Code className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm">REST API Sync</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Seamless bi-directional integration with SAP, Oracle, Tally, and custom ERP systems.</p>
                </div>
              </div>
            </section>

            {/* Technical FAQs Accordion */}
            <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-5">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900">Technical FAQs</h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-200 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full p-4 text-left font-extrabold text-xs sm:text-sm text-slate-900 bg-slate-50 hover:bg-blue-50/50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      aria-expanded={openFaq === idx}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-600' : ''}`} />
                    </button>
                    {openFaq === idx && (
                      <div className="p-4 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

          </main>

          {/* Right Sticky Sidebar Column */}
          <aside className="lg:col-span-4 space-y-6 sticky top-28">
            
            {/* Live Demo Booking Widget */}
            <div className="p-7 rounded-3xl border border-slate-200 shadow-xl space-y-5 bg-gradient-to-br from-white via-slate-50 to-blue-50/70 text-slate-900 relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Interactive Live Demo</span>
              </div>

              <h3 className="text-xl font-black leading-snug text-slate-900">Schedule Platform Walkthrough</h3>
              <p className="text-slate-600 text-xs leading-relaxed font-normal">
                Experience a live demonstration of the {product.title} platform guided by senior solution architects.
              </p>

              <div className="space-y-3 pt-1">
                <button
                  onClick={handleWhatsAppDemo}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Demo on WhatsApp</span>
                </button>

                <Link
                  to="/contact"
                  className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs text-center block transition-all"
                >
                  Inquire Enterprise License
                </Link>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                <span>Demo Availability</span>
                <span className="text-emerald-700 font-extrabold">Same Day Walkthrough</span>
              </div>
            </div>

            {/* Direct Tech Support Line */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Enterprise Tech Desk</div>
                <a href={`tel:${settings.phoneNo || '+911204256430'}`} className="text-sm font-black text-slate-900 hover:text-blue-600 transition-colors">
                  {settings.phoneNo || '+91 120 4256430'}
                </a>
              </div>
            </div>

            {/* Other Products Catalog List */}
            {otherProducts.length > 0 && (
              <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
                  Other Enterprise Software
                </h3>

                <div className="space-y-2">
                  {otherProducts.map((other, idx) => (
                    <Link
                      key={idx}
                      to={`/products/${other.slug || other.id}`}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-blue-50/60 hover:border-blue-300 border border-slate-200/80 flex items-center justify-between transition-all group"
                    >
                      <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {other.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </aside>

        </div>
      </div>

      <CTASection />
    </article>
  );
}
