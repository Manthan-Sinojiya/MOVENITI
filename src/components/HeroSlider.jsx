import React, { useState, useEffect, useRef } from 'react';
import { Award, Code, Users, GraduationCap, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function HeroSlider({
  slides: propSlides,
  currentIndex: propCurrentIndex,
  onIndexChange,
  isHovered: propIsHovered,
  setIsHovered: propSetIsHovered
}) {
  const { settings } = useAuth();
  const [localIndex, setLocalIndex] = useState(0);
  const [localIsHovered, setLocalIsHovered] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const defaultSlides = [
    {
      id: 1,
      title: "Executive Talent & Leadership Headhunting",
      subtitle: "12+ Years Industry Expertise",
      category: "Talent Acquisition",
      image: settings?.heroImage || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      icon: Award,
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
      title: "Contractual Staffing & NATS / NAPS Scheme",
      subtitle: "Compliant Statutory Payroll",
      category: "Workforce Deployments",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
      icon: Users,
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
      title: "Custom Enterprise Software & DMS Systems",
      subtitle: "Digital Automation Platforms",
      category: "Digital Technology",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
      icon: Code,
      floatingCard1: {
        title: "Proprietary Tech",
        desc: "React & Next.js Platforms",
        icon: Code,
        color: "bg-cyan-50 text-cyan-600 border-cyan-200"
      },
      floatingCard2: {
        title: "Automated Workflows",
        desc: "Document Management (DMS)",
        icon: Sparkles,
        color: "bg-purple-50 text-purple-600 border-purple-200"
      }
    },
    {
      id: 4,
      title: "Corporate Upskilling & Skill Development",
      subtitle: "Industry-Ready Training Architecture",
      category: "Skill Development",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      icon: GraduationCap,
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

  const slides = propSlides || defaultSlides;
  const currentIndex = propCurrentIndex !== undefined ? propCurrentIndex : localIndex;
  const setCurrentIndex = (val) => {
    if (onIndexChange) {
      if (typeof val === 'function') {
        onIndexChange(val(currentIndex));
      } else {
        onIndexChange(val);
      }
    } else {
      setLocalIndex(val);
    }
  };

  const isHovered = propIsHovered !== undefined ? propIsHovered : localIsHovered;
  const setIsHovered = (val) => {
    if (propSetIsHovered) {
      propSetIsHovered(val);
    } else {
      setLocalIsHovered(val);
    }
  };

  useEffect(() => {
    if (onIndexChange) return; // Managed by parent HeroSection
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, slides.length, onIndexChange]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      handlePrev();
    }
  };

  const currentSlide = slides[currentIndex] || slides[0] || {};
  const Card1Icon = currentSlide?.floatingCard1?.icon || currentSlide?.badgeIcon;
  const Card2Icon = currentSlide?.floatingCard2?.icon || currentSlide?.badgeIcon;

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-2xl group transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Active Slider Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-slate-200/50 z-30 overflow-hidden">
        <div
          key={currentIndex}
          className="h-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 transition-all duration-4500 ease-linear"
          style={{ width: '100%' }}
        />
      </div>

      {/* Main Image Banner Container */}
      <div className="relative h-96 sm:h-[480px] lg:h-[540px] xl:h-[580px] w-full overflow-hidden bg-slate-950">
        {slides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center transform scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80";
                }}
              />
              {/* Dark Gradient Overlay for High Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/20" />
              
              {/* Bottom Caption Pill (Left-aligned) */}
              <div className="absolute bottom-3 left-3 right-28 z-20 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-md max-w-full">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse shrink-0" />
                  <span className="text-sky-300 font-extrabold shrink-0">{slide.category}</span>
                  <span className="text-slate-400 font-light shrink-0">|</span>
                  <span className="text-slate-100 font-medium truncate">{slide.title}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Floating Metric Card 1 (Top Left) */}
        <div className="absolute top-4 left-4 z-20 p-3 rounded-2xl bg-white/95 border border-slate-200/90 backdrop-blur-md flex items-center gap-3 shadow-xl transition-all duration-300 hover:scale-105">
          <div className={`w-9 h-9 rounded-xl ${currentSlide.floatingCard1.color} flex items-center justify-center border shrink-0 shadow-2xs`}>
            <Card1Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-black text-slate-900 leading-snug">{currentSlide.floatingCard1.title}</div>
            <div className="text-[10px] text-slate-500 font-semibold">{currentSlide.floatingCard1.desc}</div>
          </div>
        </div>

        {/* Floating Metric Card 2 (Bottom Right) */}
        <div className="absolute bottom-14 right-4 z-20 p-3 rounded-2xl bg-white/95 border border-slate-200/90 backdrop-blur-md flex items-center gap-3 shadow-xl max-w-[230px] transition-all duration-300 hover:scale-105">
          <div className={`w-9 h-9 rounded-xl ${currentSlide.floatingCard2.color} flex items-center justify-center border shrink-0 shadow-2xs`}>
            <Card2Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 leading-tight">{currentSlide.floatingCard2.title}</div>
            <div className="text-[10px] text-slate-500 mt-0.5 font-semibold">{currentSlide.floatingCard2.desc}</div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center border border-slate-200 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center border border-slate-200 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dot Pagination Controls (Bottom Right) */}
        <div className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-6 bg-sky-400' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
