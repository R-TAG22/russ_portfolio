import React, { useEffect } from 'react';
import { X, ShieldAlert, Lock, FileText, ExternalLink, ShieldCheck } from 'lucide-react';
import { LEGAL_TEXTS } from '../data/portfolioData';

export type LegalModalType = 'fairuse' | 'privacy' | 'terms' | null;

interface LegalModalProps {
  type: LegalModalType;
  isOpen: boolean;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !type) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-xl bg-white border border-[#BCD5E6] rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[85vh] flex flex-col text-slate-800 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            {type === 'fairuse' && (
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                <ShieldAlert className="w-5 h-5"/>
              </div>
            )}
            {type === 'privacy' && (
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <Lock className="w-5 h-5"/>
              </div>
            )}
            {type === 'terms' && (
              <div className="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-200">
                <FileText className="w-5 h-5"/>
              </div>
            )}
            <div>
              <h3 className="font-urbanist font-extrabold text-base sm:text-lg text-[#1E3A5F] leading-tight">
                {type === 'fairuse' && 'Trademark & Fair Use Statement'}
                {type === 'privacy' && 'Privacy Notice & Data Security'}
                {type === 'terms' && 'Terms of Service & Disclaimer'}
              </h3>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                Legal & Compliance Safe Harbor
              </span>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5"/>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto py-5 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-inter">
          {type === 'fairuse' && (
            <>
              <div>
                <p className="font-urbanist font-bold text-sm text-[#1E3A5F]">Third-Party Trademarks & Brands</p>
                <p className="mt-1">{LEGAL_TEXTS.trademarkNotice}</p>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="font-urbanist font-bold text-sm text-[#1E3A5F]">Confidentiality & Non-Disclosure Safe Harbor</p>
                <p className="mt-1">{LEGAL_TEXTS.ndaNotice}</p>
              </div>
              <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  No sensitive customer identifiable information (PII), proprietary vendor agreements, or wholesale pricing keys are disclosed on this website.
                </span>
              </div>
            </>
          )}

          {type === 'privacy' && (
            <>
              <div>
                <p className="font-urbanist font-bold text-sm text-[#1E3A5F]">Data Collection & Privacy (RA 10173 & Global Standards)</p>
                <p className="mt-1">{LEGAL_TEXTS.privacyNotice}</p>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="font-urbanist font-bold text-sm text-[#1E3A5F]">Data Subject Rights & Inquiries</p>
                <p className="mt-1">
                  Under the Philippine Data Privacy Act of 2012 (RA 10173) and international privacy frameworks, visitors possess rights to access, rectification, and erasure of any personal transmission.
                </p>
                <p className="mt-2">
                  Direct data deletion or formal inquiry requests to:{' '}
                  <a href={`mailto:${LEGAL_TEXTS.email}`} className="font-mono text-[#0EA5E9] font-bold hover:underline">
                    {LEGAL_TEXTS.email}
                  </a>
                </p>
              </div>
            </>
          )}

          {type === 'terms' && (
            <>
              <div>
                <p className="font-urbanist font-bold text-sm text-[#1E3A5F]">Website Terms & Limitations of Liability</p>
                <p className="mt-1">
                  This portfolio website is provided solely for professional review, client evaluation, and demonstration of operational expertise. All code examples, case study write-ups, architecture breakdowns, and materials are provided "as is" without representations or warranties of any kind.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="font-urbanist font-bold text-sm text-[#1E3A5F]">Intellectual Property</p>
                <p className="mt-1">
                  Copyright © 2026 {LEGAL_TEXTS.owner}. All personal creative assets, customized portfolio interfaces, and original copywriting are reserved.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            {LEGAL_TEXTS.location}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#1E3A5F] hover:bg-[#2D5D86] text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
};
