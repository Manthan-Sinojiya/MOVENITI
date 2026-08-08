import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TrustStats from '../components/TrustStats';
import CTASection from '../components/CTASection';

export default function AboutPage() {
  const { settings } = useAuth();

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      
      {/* Header Banner */}
      <div className="w-full px-[3px] mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4 text-sky-600" />
          <span>About MOVENITI</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Empowering Business Growth Through People & Technology
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-4xl mx-auto mt-4 leading-relaxed">
          We are a team of experienced professionals with strong business acumen and a proven track record of excellence in Talent Acquisition for over 12 years. We specialize in delivering comprehensive recruitment, workforce solutions, corporate training, and innovative digital technology solutions.
        </p>
      </div>

      {/* Stats Bar */}
      <TrustStats />

      {/* Main Content Sections */}
      <div className="w-full px-[3px] py-20 space-y-16">
        
        {/* Section 1: History & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Over 12 Years of Talent Acquisition Leadership
            </h2>
            
            {settings.aboutDescription ? (
              settings.aboutDescription.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))
            ) : (
              <>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  We are a team of experienced professionals with strong business acumen and a proven track record of excellence in Talent Acquisition for over 12 years. We specialize in delivering comprehensive recruitment and workforce solutions, including Permanent Staffing, Temporary Staffing, Contract Staffing, and Project-Based Hiring, helping organizations build skilled and high-performing teams across diverse industries.
                </p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Beyond recruitment, our expertise extends to Training & Development, enabling organizations to enhance employee capabilities and drive business growth. We also provide innovative technology solutions, including Web Development, IT Product Development, and Document Management System (DMS) solutions, helping businesses streamline operations, improve productivity, and accelerate digital transformation.
                </p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  With a commitment to quality, integrity, and client satisfaction, we strive to become a trusted strategic partner by delivering customized solutions that empower businesses and professionals to achieve long-term success.
                </p>
              </>
            )}
            
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-sky-800 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 shrink-0 text-sky-600" />
              <span>Official Registration No: <strong>{settings.registrationNo || 'UDYAM-UP-28-0233774'}</strong></span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="MOVENITI Leadership" 
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Technology Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80" 
                alt="Technology Solutions" 
                className="w-full h-96 object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Innovative Technology & Software Solutions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We provide innovative technology solutions, including <strong>Web Development, IT Product Development, and Document Management System (DMS) solutions</strong>.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              These products help enterprise clients streamline operations, improve employee productivity, reduce manual friction, and accelerate digital transformation.
            </p>

            <div className="space-y-2">
              {['Task Manager Suite', 'Hospital Management System', 'Learning Management System (LMS)', 'Lead Manager & CRM', 'Ticket Manager', 'Retail POS Manager'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <CTASection />
    </div>
  );
}
