import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Logo({ size = 'md', variant = 'dark', showTagline = true, clickable = true }) {
  const { settings } = useAuth();
  const logoUrl = settings?.logoUrl;
  const companyName = settings?.companyName || 'MOVENITI';

  // Size mappings
  const sizeClasses = {
    sm: {
      box: 'w-8 h-8 rounded-lg',
      svg: 'w-4 h-4',
      text: 'text-lg font-black',
      tag: 'text-[9px]',
      badge: 'text-[9px] px-1.5 py-0.2',
    },
    md: {
      box: 'w-10 h-10 rounded-xl',
      svg: 'w-5 h-5',
      text: 'text-2xl font-black',
      tag: 'text-[10px]',
      badge: 'text-[10px] px-2 py-0.5',
    },
    lg: {
      box: 'w-12 h-12 rounded-2xl',
      svg: 'w-6 h-6',
      text: 'text-3xl font-black',
      tag: 'text-xs',
      badge: 'text-xs px-2.5 py-0.5',
    }
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  const content = (
    <div className="flex items-center gap-3 group select-none">
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={companyName}
          className={`${currentSize.box} object-contain rounded-xl shadow-xs group-hover:scale-105 transition-transform duration-300`}
        />
      ) : (
        <div className={`${currentSize.box} bg-slate-900 p-[1.5px] rounded-xl shadow-sm group-hover:scale-105 transition-transform duration-300 bg-gradient-to-tr from-slate-900 via-sky-800 to-sky-500`}>
          <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center border border-slate-100/80">
            {/* Modern Geometric Interlocking M Logo Mark */}
            <svg
              className={`${currentSize.svg} text-sky-600`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 18V6l6 7.5L16 6v12" className="text-sky-600" />
              <path d="M20 18l-4-5" className="text-sky-500" strokeWidth="2" />
              <circle cx="20" cy="18" r="1.2" fill="currentColor" className="text-sky-600" />
            </svg>
          </div>
        </div>
      )}

      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2">
          <span className={`${currentSize.text} tracking-wider transition-colors ${
            variant === 'light' 
              ? 'text-white group-hover:text-sky-300' 
              : 'text-slate-900 group-hover:text-sky-600'
          }`}>
            {companyName}
          </span>
          <span className={`uppercase font-bold rounded-full ${currentSize.badge} hidden sm:inline-flex items-center gap-1 ${
            variant === 'light'
              ? 'bg-sky-950/80 text-sky-300 border border-sky-800/80'
              : 'bg-sky-50 text-sky-700 border border-sky-200'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
            <span>UDYAM</span>
          </span>
        </div>
        {showTagline && (
          <span className={`${currentSize.tag} font-medium tracking-wider hidden md:block ${
            variant === 'light' ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Talent • Staffing • Technology Solutions
          </span>
        )}
      </div>
    </div>
  );

  if (clickable) {
    return <Link to="/" className="inline-block">{content}</Link>;
  }

  return content;
}
