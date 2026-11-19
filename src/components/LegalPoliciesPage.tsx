import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Lock,
  FileText,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { LEGAL_TEXTS } from '../data/portfolioData';

export type PolicyTabId = 'fairuse' | 'nda' | 'privacy' | 'terms';

interface LegalPoliciesPageProps {
  initialPolicy?: PolicyTabId;
  onBackHome?: () => void;
}

export const LegalPoliciesPage: React.FC<LegalPoliciesPageProps> = ({
  initialPolicy = 'fairuse',
}) => {
  const [activePolicy, setActivePolicy] = useState<PolicyTabId>(initialPolicy);

  useEffect(() => {
    setActivePolicy(initialPolicy);
  }, [initialPolicy]);

  const policyTabs: {
    id: PolicyTabId;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    badge: string;
  }[] = [
    {
      id: 'fairuse',
      label: 'Trademark & Fair Use Statement',
      shortLabel: 'Trademark & Fair Use',
      icon: <ShieldAlert className="w-4 h-4 text-[#0EA5E9]" />,
      badge: 'Safe Harbor Notice',
    },
    {
      id: 'nda',
      label: 'NDA & Data Sanitization Policy',
      shortLabel: 'NDA & Confidentiality',
      icon: <ShieldCheck className="w-4 h-4 text-[#0EA5E9]" />,
      badge: 'Client Confidentiality',
    },
    {
      id: 'privacy',
      label: 'Privacy Notice (RA 10173 & GDPR)',
      shortLabel: 'Privacy Policy',
      icon: <Lock className="w-4 h-4 text-[#0EA5E9]" />,
      badge: 'Data Protection',
    },
    {
      id: 'terms',
      label: 'Terms of Service & Disclaimer',
      shortLabel: 'Terms of Service',
      icon: <FileText className="w-4 h-4 text-[#0EA5E9]" />,
      badge: 'Legal Terms',
    },
  ];

  return (
    <div
      id="legal-policies-page"
      className="w-full max-w-4xl mx-auto px-4 sm:px-8 py-4 sm:py-6 flex-1 flex flex-col justify-center animate-fade-up font-inter text-[#1E3A5F]"
      style={{
        animationDuration: '0.45s',
        animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Centered Horizontal Policy Tab Bar */}
      <div className="flex justify-center pb-4 border-b border-[#BCD5E6]">
        <div
          id="legal-policy-submenu"
          className="flex items-center justify-center gap-1.5 flex-wrap bg-white/90 p-1.5 rounded-2xl border border-[#BCD5E6] shadow-2xs"
          role="tablist"
          aria-label="Legal Policy Sub-Menus"
        >
          {policyTabs.map((tab) => {
            const isActive = activePolicy === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePolicy(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#1E3A5F] text-white shadow-xs'
                    : 'text-[#1E3A5F]/80 hover:text-[#1E3A5F] hover:bg-[#38BDF8]/10'
                }`}
              >
                {tab.icon}
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Centered Main Policy Content Card */}
      <div className="mt-5 w-full">
        <section className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-sm space-y-5">
          {activePolicy === 'fairuse' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#BCD5E6]/70 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0EA5E9]">
                    Section 01 • Nominative Fair Use
                  </span>
                  <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F]">
                    Trademark & Fair Use Statement
                  </h2>
                </div>
                <ShieldAlert className="w-7 h-7 text-[#0EA5E9] shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-[#1E3A5F]/90 leading-relaxed">
                {LEGAL_TEXTS.trademarkNotice}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] space-y-1">
                  <div className="font-bold text-xs text-[#1E3A5F] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA5E9]" />
                    <span>Nominative Identification Only</span>
                  </div>
                  <p className="text-[11px] text-[#2D5D86] leading-relaxed">
                    Platform logos (Shopify, TikTok Shop, Home Depot, Amazon, WooCommerce) and client storefront names are cited strictly to identify systems and projects where operational work was performed.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] space-y-1">
                  <div className="font-bold text-xs text-[#1E3A5F] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA5E9]" />
                    <span>No Implied Endorsement</span>
                  </div>
                  <p className="text-[11px] text-[#2D5D86] leading-relaxed">
                    Display of any third-party brand mark does not imply corporate sponsorship, exclusive partnership, or direct endorsement by the trademark holder.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePolicy === 'nda' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#BCD5E6]/70 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0EA5E9]">
                    Section 02 • Client Confidentiality
                  </span>
                  <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F]">
                    NDA & Data Sanitization Policy
                  </h2>
                </div>
                <ShieldCheck className="w-7 h-7 text-[#0EA5E9] shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-[#1E3A5F]/90 leading-relaxed">
                {LEGAL_TEXTS.ndaNotice}
              </p>

              <div className="space-y-2.5 pt-1 text-xs text-[#1E3A5F]/90">
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#1E3A5F]">Sanitized Operational Metrics: </span>
                    <span>
                      SKU counts (25K+ matrix variants), daily throughput velocities (400–600 SKUs/day), and Shop Performance Scores (4.8★) represent aggregated career benchmarks and do not expose proprietary financial ledgers or trade secrets.
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#1E3A5F]">Zero Customer PII Exposure: </span>
                    <span>
                      No buyer personal data, supplier pricing sheets, internal ERP credentials, or confidential merchant backend screenshots are stored or published on this portfolio.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePolicy === 'privacy' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#BCD5E6]/70 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0EA5E9]">
                    Section 03 • Data Protection (RA 10173 & GDPR)
                  </span>
                  <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F]">
                    Privacy Notice & Data Security
                  </h2>
                </div>
                <Lock className="w-7 h-7 text-[#0EA5E9] shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-[#1E3A5F]/90 leading-relaxed">
                {LEGAL_TEXTS.privacyNotice}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] space-y-1">
                  <div className="font-bold text-xs text-[#1E3A5F]">Minimal Data Collection</div>
                  <p className="text-[11px] text-[#2D5D86] leading-relaxed">
                    When you submit an inquiry via the "Hire me" modal or email, only your name, email address, and project message are used to reply to your request.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] space-y-1">
                  <div className="font-bold text-xs text-[#1E3A5F]">Your Data Rights</div>
                  <p className="text-[11px] text-[#2D5D86] leading-relaxed">
                    You may request access, correction, or immediate deletion of any correspondence at any time by emailing{' '}
                    <span className="font-mono text-[#0EA5E9]">{LEGAL_TEXTS.email}</span>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePolicy === 'terms' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#BCD5E6]/70 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0EA5E9]">
                    Section 04 • Portfolio Usage Terms
                  </span>
                  <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F]">
                    Terms of Service & Disclaimer
                  </h2>
                </div>
                <FileText className="w-7 h-7 text-[#0EA5E9] shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-[#1E3A5F]/90 leading-relaxed">
                This portfolio website is operated by <strong>{LEGAL_TEXTS.owner}</strong> solely for professional career evaluation, client discovery, and e-commerce operations consulting inquiries.
              </p>

              <div className="space-y-2.5 pt-1 text-xs text-[#1E3A5F]/90">
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6]">
                  <span className="font-bold text-[#1E3A5F]">Informational Purposes Only: </span>
                  <span>
                    Case studies, playbooks, and blog articles on catalog architecture and marketplace compliance are provided "as-is" for informational review and do not constitute formal legal or regulatory counsel.
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6]">
                  <span className="font-bold text-[#1E3A5F]">Intellectual Property of Original Code & Copy: </span>
                  <span>
                    Original portfolio layout, biographical copy, and custom graphics are © 2026 {LEGAL_TEXTS.owner}. External storefront links open in a new tab and are governed by their respective merchants' terms.
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
