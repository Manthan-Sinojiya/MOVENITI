import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, ShieldCheck, CheckCircle2, Award, Code, Users, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import HeroSlider from './HeroSlider';
import ParticleNetworkBackground from './ParticleNetworkBackground';

export default function HeroSection() {
  const { settings } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const heroSlides = [
    {
      id: 1,
      category: "Talent Acquisition",
      badgeIcon: Award,
      headlineAccent: "Building High-Impact Teams.",
      headlineMain: "Enabling Executive Growth.",
      description: "MOVENITI connects leading enterprise organizations with high-caliber executive leadership, specialized technical talent, and permanent staffing solutions across core market sectors.",
      features: [
        "12+ Years Executive Headhunting",
        "Permanent & Leadership Search",
        "Pan-India Talent Pipeline",
        "98% Placement Retention Rate"
      ],
      badgeText: "12+ Years Trust",
      badgeSubtext: "Leadership Recruitment",
      image: settings?.heroImage || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      title: "Executive Talent & Leadership Headhunting",
      alt: "Corporate executive team strategy meeting",
      floatingCard1: {
        title: "12+ Years Trust",
        desc: "Leadership Recruitment",
        icon: Award,
        color: "bg-sky-50 text-sky-600 border-sky-200"
      },
      floatingCard2: {
        title: "People + Tech Engine",
        desc: "Pan-India Placement Network",
        icon: Users,
        color: "bg-emerald-50 text-emerald-600 border-emerald-200"
      }
    },
    {
      id: 2,
      category: "Workforce Deployments",
      badgeIcon: Users,
      headlineAccent: "Scalable Contract Staffing.",
      headlineMain: "Statutory NATS & NAPS.",
      description: "Delivering end-to-end contractual workforce administration, bulk industrial plant deployments, and statutory government apprenticeship (NATS & NAPS) scheme portal management.",
      features: [
        "100% Statutory ESI & PF Compliance",
        "NATS & NAPS Govt Scheme Portal",
        "19+ Enterprise Corporate Partners",
        "Bulk Industrial Workforce Deployments"
      ],
      badgeText: "NATS & NAPS Admin",
      badgeSubtext: "Govt Apprenticeship Schemes",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
      title: "Contractual Staffing & NATS / NAPS Scheme",
      alt: "Professional corporate workforce team",
      floatingCard1: {
        title: "19+ Enterprise Clients",
        desc: "Trusted Industry Leaders",
        icon: Users,
        color: "bg-blue-50 text-blue-600 border-blue-200"
      },
      floatingCard2: {
        title: "NATS & NAPS Admin",
        desc: "Govt Apprenticeship Portal",
        icon: Award,
        color: "bg-indigo-50 text-indigo-600 border-indigo-200"
      }
    },
    {
      id: 3,
      category: "Digital Technology",
      badgeIcon: Code,
      headlineAccent: "Enterprise Software Build.",
      headlineMain: "Cloud & Automation.",
      description: "Architecting modern web applications, scalable ERP portals, cloud API integrations, and custom business automation tools designed for high-availability enterprise operations.",
      features: [
        "Full-Stack Web & SaaS Portals",
        "Cloud Microservices Architecture",
        "Enterprise Workflow Automation",
        "Custom ERP & System Integration"
      ],
      badgeText: "Custom Software",
      badgeSubtext: "Web & Enterprise SaaS",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
      title: "Custom Enterprise Software & DMS Systems",
      alt: "Software engineers developing enterprise portal",
      floatingCard1: {
        title: "Proprietary Tech",
        desc: "React & Next.js Platforms",
        icon: Code,
        color: "bg-cyan-50 text-cyan-600 border-cyan-200"
      },
      floatingCard2: {
        title: "Automated Workflows",
        desc: "Document Management (DMS)",
        icon: Code,
        color: "bg-purple-50 text-purple-600 border-purple-200"
      }
    },
    {
      id: 4,
      category: "Skill Development",
      badgeIcon: GraduationCap,
      headlineAccent: "Empowering Workforce Skills.",
      headlineMain: "Industry Upskilling.",
      description: "Designing tailored corporate upskilling curricula, practical hands-on training frameworks, and train-and-deploy models engineered for enterprise productivity.",
      features: [
        "Industry-Aligned Corporate Curricula",
        "Train-and-Deploy Talent Models",
        "Practical Technical Workshops",
        "Quality & Skill Performance Metrics"
      ],
      badgeText: "Train & Deploy",
      badgeSubtext: "Custom Corporate Upskilling",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
      title: "Corporate Upskilling & Skill Development",
      alt: "Corporate skill training session",
      floatingCard1: {
        title: "Train & Deploy",
        desc: "Custom Corporate Upskilling",
        icon: GraduationCap,
        color: "bg-emerald-50 text-emerald-600 border-emerald-200"
      },
      floatingCard2: {
        title: "98% Retain Rate",
        desc: "Quality & Compliance Metrics",
        icon: Award,
        color: "bg-sky-50 text-sky-600 border-sky-200"
      }
    }
  ];

  const currentSlide = heroSlides[currentIndex];

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered, heroSlides.length]);

  const handleWhatsAppClick = () => {
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(settings.whatsappDefaultMsg || "Hello MOVENITI, I would like to inquire about your corporate services.");
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section className="relative pt-[72px] sm:pt-[76px] lg:pt-[80px] pb-16 md:pb-20 overflow-hidden bg-white">
      {/* Dynamic Constellation Particle Network Background */}
      <ParticleNetworkBackground />

      {/* Background Lighting & Grid Effects */}
      <div className="absolute inset-0 bg-grid-pattern-light opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-sky-200/40 via-blue-100/30 to-indigo-100/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full px-[3px] relative z-10 pt-2">
        
        {/* Full-Cover Top Line Category Navigation Bar (Left to Right) */}
        <div className="w-full mb-[8px]">
          <div className="w-full bg-slate-100/90 backdrop-blur-md p-2 rounded-2xl border border-slate-200/90 shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {heroSlides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              const IconComp = slide.badgeIcon;
              return (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-full inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl text-sm sm:text-base font-extrabold transition-all duration-300 cursor-pointer text-center ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-md border border-slate-900 scale-[1.02]'
                      : 'bg-white/80 text-slate-700 hover:bg-white hover:text-slate-900 border border-slate-200/70 shadow-2xs'
                  }`}
                >
                  <IconComp className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${isActive ? 'text-sky-400' : 'text-slate-500'}`} />
                  <span className="truncate">{slide.category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">

            {/* Dynamic Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.18]">
              {currentSlide.headlineAccent}{' '}
              <span className="text-gradient-sky">{currentSlide.headlineMain}</span>
            </h1>

            {/* Dynamic Supporting Paragraph */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal transition-all duration-300">
              {currentSlide.description}
            </p>

            {/* Dynamic Feature Bullets Grid with Light-Dark Theme Color Background */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 w-full text-left text-base sm:text-lg text-slate-700 font-medium">
              {currentSlide.features.map((feat, fIdx) => (
                <div
                  key={fIdx}
                  className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-slate-100/90 hover:bg-white border border-slate-200/90 hover:border-sky-400 transition-all duration-300 shadow-2xs hover:shadow-md min-h-[72px]"
                >
                  <div className="w-8 h-8 rounded-xl bg-sky-100/90 border border-sky-200 flex items-center justify-center shrink-0 shadow-2xs">
                    <CheckCircle2 className="w-5 h-5 text-sky-600" />
                  </div>
                  <span className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">{feat}</span>
                </div>
              ))}
            </div>

            {/* Call to Action Buttons Centered */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3 w-full mx-auto">
              <button
                onClick={handleWhatsAppClick}
                className="w-full sm:w-auto min-w-[230px] sm:min-w-[260px] px-10 py-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base sm:text-lg shadow-md shadow-emerald-700/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group cursor-pointer"
              >
                <MessageSquare className="w-6 h-6 text-white" />
                <span>Talk to an Expert</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>

              <Link
                to="/services"
                className="w-full sm:w-auto min-w-[210px] sm:min-w-[240px] px-10 py-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-900 font-extrabold text-base sm:text-lg transition-all duration-300 flex items-center justify-center text-center shadow-md hover:scale-105 active:scale-95"
              >
                Explore Services
              </Link>
            </div>

          </div>

          {/* Right Visual Element: Synchronized Hero Slider Image with 5px Top Space from heroSlides */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto w-full">
              <HeroSlider
                slides={heroSlides}
                currentIndex={currentIndex}
                onIndexChange={setCurrentIndex}
                isHovered={isHovered}
                setIsHovered={setIsHovered}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
