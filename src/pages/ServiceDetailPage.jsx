import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getServiceBySlug, getServices } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Briefcase, CheckCircle2, ArrowRight, ArrowLeft, MessageSquare, 
  ShieldCheck, Sparkles, Building2, Users, Award, Code, GraduationCap,
  Clock, FileText, Check, HelpCircle, ChevronDown, PhoneCall,
  Lock, Zap, Globe, Layers, Download, Share2, Star, CheckSquare
} from 'lucide-react';
import gsap from 'gsap';
import CTASection from '../components/CTASection';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { settings } = useAuth();
  const [service, setService] = useState(null);
  const [otherServices, setOtherServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const heroRef = useRef(null);
  const contentRef = useRef(null);

  const iconMap = {
    Users,
    Briefcase,
    Award,
    GraduationCap,
    Building2,
    Code
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError(null);

    Promise.all([
      getServiceBySlug(slug),
      getServices()
    ])
      .then(([resService, resAll]) => {
        if (resService.data.success) {
          const serviceData = resService.data.data;
          setService(serviceData);

          // SEO Optimization: Update Title, Meta Description & JSON-LD Schema
          const pageTitle = `${serviceData.title} | Corporate Services & Solutions - MOVENITI`;
          document.title = pageTitle;

          // Update Meta Description
          const metaDesc = document.querySelector('meta[name="description"]');
          const metaContent = serviceData.shortDescription || serviceData.description || `MOVENITI ${serviceData.title} - Statutory compliant corporate workforce and technology service solutions in India.`;
          if (metaDesc) {
            metaDesc.setAttribute('content', metaContent.substring(0, 160));
          }

          // Inject Structured Data (JSON-LD) for SEO Rich Snippets
          const schemaScriptId = 'service-json-ld';
          let existingScript = document.getElementById(schemaScriptId);
          if (!existingScript) {
            existingScript = document.createElement('script');
            existingScript.id = schemaScriptId;
            existingScript.type = 'application/ld+json';
            document.head.appendChild(existingScript);
          }

          const jsonLdData = {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": serviceData.title,
            "description": serviceData.shortDescription || serviceData.description,
            "provider": {
              "@type": "Organization",
              "name": "MOVENITI",
              "url": "https://moveniti.com",
              "logo": "https://moveniti.com/logo.png"
            },
            "serviceType": serviceData.category || "Corporate Service",
            "areaServed": {
              "@type": "Country",
              "name": "India"
            },
            "termsOfService": "https://moveniti.com/terms",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "priceCurrency": "INR"
            }
          };

          existingScript.textContent = JSON.stringify(jsonLdData);
        } else {
          setError('Service details not found');
        }

        if (resAll.data.success) {
          setOtherServices(resAll.data.data.filter(s => s.slug !== slug && s.id !== slug && s._id !== slug));
        }
      })
      .catch(() => setError('Unable to load service details.'))
      .finally(() => setLoading(false));

    return () => {
      // Clean up JSON-LD script on unmount
      const script = document.getElementById('service-json-ld');
      if (script) script.remove();
    };
  }, [slug]);

  // GSAP Animations on Load
  useEffect(() => {
    if (service && heroRef.current && contentRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(heroRef.current, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );

        gsap.fromTo(contentRef.current.children,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out', delay: 0.2 }
        );
      });
      return () => ctx.revert();
    }
  }, [service]);

  const handleWhatsAppInquiry = () => {
    if (!service) return;
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Hello MOVENITI Corporate Team,\n\nI am interested in your service: "${service.title}".\n\nPlease share the detailed SLA proposal, pricing models, and deployment timeline.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: service?.title,
        text: service?.shortDescription,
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
          <div className="w-12 h-12 border-4 border-sky-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 font-bold text-xs uppercase tracking-wider">Loading Corporate Specification...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="pt-32 pb-24 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md px-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center mx-auto text-2xl font-bold">
            !
          </div>
          <h2 className="text-2xl font-black text-slate-900">Service Specification Not Found</h2>
          <p className="text-slate-600 text-sm">The requested corporate service detail page could not be located.</p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-md hover:bg-slate-800 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Corporate Services</span>
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = iconMap[service.icon] || Briefcase;

  const faqs = [
    {
      q: `What is the SLA response timeline for ${service.title}?`,
      a: "MOVENITI guarantees candidate shortlisting, initial audit reports, or scope breakdown within 24 to 48 hours of SLA agreement signing."
    },
    {
      q: "How does MOVENITI ensure statutory compliance?",
      a: "Our dedicated compliance team manages end-to-end ESI, PF, Factory Act requirements, and government portal registrations (NAPS/NATS) with zero-penalty guarantees."
    },
    {
      q: "Can this service be scaled across multiple regional plants/offices?",
      a: "Yes. MOVENITI operates with a Pan-India delivery infrastructure capable of simultaneous multi-location execution across Tier-1, Tier-2, and Tier-3 industrial corridors."
    },
    {
      q: "What candidate replacement or quality guarantees are offered?",
      a: "We provide an SLA-backed 90-day candidate replacement window at zero additional sourcing fee for contract and permanent staffing modules."
    }
  ];

  return (
    <article className="pt-24 pb-20 bg-white min-h-screen">
      
      {/* Top Breadcrumb & SEO Navigation Bar */}
      <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3.5 mb-8">
        <div className="w-full px-[3px] flex items-center justify-between gap-4">
          <ol className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto list-none">
            <li>
              <Link to="/" className="hover:text-sky-600 transition-colors shrink-0">Home</Link>
            </li>
            <li className="text-slate-300">/</li>
            <li>
              <Link to="/services" className="hover:text-sky-600 transition-colors shrink-0">Services</Link>
            </li>
            <li className="text-slate-300">/</li>
            <li className="text-slate-900 font-bold truncate max-w-[200px] sm:max-w-none" aria-current="page">
              {service.title}
            </li>
          </ol>

          <button
            onClick={handleShareLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-sky-600 px-3 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs transition-all cursor-pointer"
            title="Share this service page"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </nav>

      {/* World-Class Executive Hero Header Section */}
      <header ref={heroRef} className="w-full px-[3px] mb-12">
        <div className="rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl relative overflow-hidden bg-gradient-to-br from-white via-sky-50/50 to-blue-50/30 text-slate-900">
          
          {/* Ambient Lighting Background */}
          <div className="absolute top-0 right-0 w-[420px] h-[280px] bg-sky-200/30 rounded-full blur-[130px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-8 space-y-6">
              
              {/* Category Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                  <span>{service.category || 'Corporate Service'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Statutory SLA Compliant</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                  <Globe className="w-3.5 h-3.5 text-slate-500" />
                  <span>Pan-India Delivery</span>
                </span>
              </div>

              {/* Main Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                {service.title}
              </h1>

              {/* Short Description */}
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                {service.shortDescription || service.description}
              </p>

              {/* Executive Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-2xl">
                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-sky-600">100%</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Statutory Audit</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-emerald-600">24-48h</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Response SLA</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-slate-900">Zero</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Liability Risk</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-center">
                  <div className="text-xl font-black text-indigo-600">Dedicated</div>
                  <div className="text-[10px] font-bold uppercase text-slate-500 mt-0.5">Account Pod</div>
                </div>
              </div>

              {/* Call-To-Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-3">
                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Inquire via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm transition-all text-center shadow-md hover:scale-105 active:scale-95"
                >
                  Request SLA Proposal
                </Link>
              </div>

            </div>

            {/* Right Icon Visual Container */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-3xl bg-white border-2 border-sky-200 text-sky-600 flex items-center justify-center shadow-2xl transform hover:rotate-3 transition-all duration-500 group">
                  <IconComponent className="w-18 h-18 sm:w-24 sm:h-24 group-hover:scale-110 transition-transform" />
                </div>
                
                {/* Floating Rating Badge */}
                <div className="absolute -bottom-3 -left-4 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-md flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Enterprise SLA Rated</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content Area & Sticky Sidebar Grid */}
      <div ref={contentRef} className="w-full px-[3px] mb-20">
        
        {/* Navigation Tabs Bar for Content Deep-Dive */}
        <div className="flex items-center gap-2 border-b border-slate-200 mb-8 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-sky-600 text-sky-600 bg-sky-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Scope & Capabilities
          </button>

          <button
            onClick={() => setActiveTab('features')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'features'
                ? 'border-sky-600 text-sky-600 bg-sky-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Deliverables & Features ({service.features?.length || 0})
          </button>

          <button
            onClick={() => setActiveTab('process')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'process'
                ? 'border-sky-600 text-sky-600 bg-sky-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Execution Roadmap
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className={`px-5 py-3 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'faqs'
                ? 'border-sky-600 text-sky-600 bg-sky-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Service FAQs
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Comprehensive Service Details */}
          <main className="lg:col-span-8 space-y-8">
            
            {/* Detailed Scope Section */}
            {(activeTab === 'overview' || activeTab === 'all') && (
              <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      Service Scope & Operational Framework
                    </h2>
                    <p className="text-xs text-slate-500">Structured corporate capabilities and SLA execution model</p>
                  </div>
                </div>

                <div className="text-slate-600 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line font-normal">
                  {service.fullDescription || service.description}
                </div>

                {/* Key Value Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase">100% Statutory Backing</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Compliant with ESI, PF, Labour Laws & Government Subsidy Portals.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <Zap className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase">Turnaround Guarantee</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Sourcing and initial audit reports dispatched within 24 to 48 hours.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Service Deliverables & Features */}
            {service.features && service.features.length > 0 && (
              <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      Included SLA Deliverables & Capabilities
                    </h2>
                    <p className="text-xs text-slate-500">Every module included under the MOVENITI service guarantee</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-sky-300 hover:bg-sky-50/30 transition-all flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Delivery Lifecycle Roadmap */}
            <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Corporate Delivery Lifecycle
              </h2>
              <p className="text-xs text-slate-500 -mt-4">3-Step Execution Model managed by dedicated account leads</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-sky-300 transition-all relative">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-sky-600 text-white font-black text-xs flex items-center justify-center shadow-xs">01</span>
                    <Clock className="w-4 h-4 text-sky-500" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Audit & Alignment</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Analyzing headcount specifications, statutory guidelines, or technical requirements.</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-sky-300 transition-all relative">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-sky-600 text-white font-black text-xs flex items-center justify-center shadow-xs">02</span>
                    <Users className="w-4 h-4 text-sky-500" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Sourcing & Deployment</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Headhunting executive candidates, onboarding contract personnel, or engineering custom software.</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-sky-300 transition-all relative">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-sky-600 text-white font-black text-xs flex items-center justify-center shadow-xs">03</span>
                    <Award className="w-4 h-4 text-sky-500" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Compliance & Retention</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Ongoing account oversight, quarterly performance audits, and statutory portal synchronization.</p>
                </div>
              </div>
            </section>

            {/* Service FAQs with Rich Snippet Accordion */}
            <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xs space-y-5">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-sky-600" />
                <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-200 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full p-4 text-left font-extrabold text-xs sm:text-sm text-slate-900 bg-slate-50 hover:bg-sky-50/50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      aria-expanded={openFaq === idx}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180 text-sky-600' : ''}`} />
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
            
            {/* Corporate Proposal CTA Card */}
            <div className="p-7 rounded-3xl border border-slate-900 shadow-xl space-y-5 bg-slate-900 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-[50px] pointer-events-none" />
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Enterprise SLA Guarantee</span>
              </div>

              <h3 className="text-xl font-black leading-snug">Require a Tailored SLA Proposal?</h3>
              <p className="text-slate-300 text-xs leading-relaxed font-normal">
                Speak directly with MOVENITI corporate leadership and technical architects for custom pricing and deployment timelines.
              </p>

              <div className="space-y-3 pt-1">
                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </button>

                <Link
                  to="/contact"
                  className="w-full py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-xs text-center block transition-all"
                >
                  Request SLA Proposal
                </Link>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                <span>Fast Response SLA</span>
                <span className="text-sky-400">Within 2 Hours</span>
              </div>
            </div>

            {/* Direct Phone Support Widget */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-200">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Direct Corporate Desk</div>
                <a href={`tel:${settings.phoneNo || '+911204256430'}`} className="text-sm font-black text-slate-900 hover:text-sky-600 transition-colors">
                  {settings.phoneNo || '+91 120 4256430'}
                </a>
              </div>
            </div>

            {/* Other Corporate Services Navigation List */}
            {otherServices.length > 0 && (
              <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
                  Other Corporate Services
                </h3>

                <div className="space-y-2">
                  {otherServices.map((other, idx) => (
                    <Link
                      key={idx}
                      to={`/services/${other.slug || other.id}`}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 hover:border-sky-300 border border-slate-200/80 flex items-center justify-between transition-all group"
                    >
                      <span className="text-xs font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                        {other.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all" />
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
