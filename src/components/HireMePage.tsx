import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Clock,
  ExternalLink,
  ShieldCheck,
  Laptop,
  Wifi,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { HirePrefillContext } from './WorkProjectDetailPage';
import { PolicyTabId } from './LegalPoliciesPage';

interface HireMePageProps {
  initialContext?: HirePrefillContext | null;
  onClearContext?: () => void;
  onBackHome: () => void;
  onGoToWork: () => void;
  onOpenPolicies?: (policy?: PolicyTabId) => void;
}

const ENGAGEMENT_MODELS = [
  { id: 'Full-time Dedicated', label: 'Full-Time Dedicated' },
  { id: 'Part-time Retainer', label: 'Part-Time Retainer' },
  { id: 'Catalog / Migration Sprint', label: 'Catalog Sprint' },
  { id: 'TikTok Shop Operations', label: 'TikTok Shop Ops' },
];

const FOCUS_SCOPES = [
  'Shopify Plus & Matrices',
  'TikTok Shop & FBT',
  'Home Depot / Multi-Channel',
  'Bulk CSV & Catalog Audit',
  '4-VA Pod Scaling',
  'Product Retouching & Video',
  'Social Media & Content Strategy',
];

const CATALOG_TIERS = [
  'Under 500 SKUs',
  '500 – 3,000 SKUs',
  '3,000 – 10,000 SKUs',
  '10,000 – 25,000+ SKUs',
];

export const HireMePage: React.FC<HireMePageProps> = ({
  initialContext,
  onClearContext,
  onBackHome,
  onGoToWork,
  onOpenPolicies,
}) => {
  const [engagementModel, setEngagementModel] = useState<string>('Full-time Dedicated');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Shopify Plus & Matrices']);
  const [catalogSize, setCatalogSize] = useState<string>('500 – 3,000 SKUs');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    storeUrl: '',
    timezone: 'EST (9 AM – 5 PM)',
    message: '',
  });

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'brief' | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  // Apply project context if user clicked "Request Similar Architecture" from a Work project page
  useEffect(() => {
    if (initialContext) {
      if (initialContext.note) {
        setFormData((prev) => ({
          ...prev,
          message: prev.message || initialContext.note || '',
        }));
      }
      if (initialContext.service?.toLowerCase().includes('home depot')) {
        setSelectedScopes(['Home Depot / Multi-Channel', 'Bulk CSV & Catalog Audit']);
      } else if (initialContext.note?.toLowerCase().includes('tiktok')) {
        setSelectedScopes(['TikTok Shop & FBT']);
        setEngagementModel('TikTok Shop Operations');
      } else if (initialContext.service?.toLowerCase().includes('social')) {
        setSelectedScopes(['Social Media & Content Strategy', 'Product Retouching & Video']);
      } else if (initialContext.service?.toLowerCase().includes('catalog')) {
        setSelectedScopes(['Shopify Plus & Matrices', 'Bulk CSV & Catalog Audit']);
      }
    }
  }, [initialContext]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((item) => item !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const buildInquiryText = () => {
    const refLine = initialContext?.projectTitle
      ? `Reference Case Study: ${initialContext.projectTitle}\n`
      : '';
    return (
      `Hi Russell,\n\n` +
      `My name is ${formData.name || '[Your Name]'}.\n` +
      `Email: ${formData.email || '[Your Email]'}\n` +
      `Company / Brand: ${formData.company || 'Not provided'}\n` +
      `Storefront URL: ${formData.storeUrl || 'Not provided'}\n` +
      `${refLine}` +
      `Engagement Model: ${engagementModel}\n` +
      `Focus Areas: ${selectedScopes.join(', ')}\n` +
      `Estimated Catalog Scale: ${catalogSize}\n` +
      `Preferred Timezone Overlap: ${formData.timezone || 'Flexible'}\n\n` +
      `Project & Role Details:\n${formData.message || '[Project details]'}\n\n` +
      `Thank you!`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Operations Inquiry: ${formData.company || formData.name} (${engagementModel})`;
    const body = buildInquiryText();
    setSentSuccess(true);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopy = (type: 'email' | 'phone' | 'brief', value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <main
      id="hire-me-page"
      className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-5 sm:py-8 flex-1 flex flex-col gap-6 sm:gap-8 animate-fade-up font-inter text-[#1E3A5F]"
      style={{
        animationDuration: '0.4s',
        animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top Bar & Editorial Header */}
      <section className="space-y-4 pb-6 border-b border-[#BCD5E6]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#EFF6FB] border border-[#BCD5E6] hover:border-[#1E3A5F] text-xs sm:text-sm font-bold text-[#1E3A5F] transition-all shadow-2xs cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#0EA5E9]" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#5A7A98]">
            <span>{PERSONAL_INFO.location} (UTC+8)</span>
            <span aria-hidden="true">·</span>
            <span>EST / PST / GMT / AEST Overlap</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#1E3A5F]">12–24h Async Response</span>
          </div>
        </div>

        <div className="max-w-3xl space-y-2.5 pt-1">
          <h1
            className="font-urbanist font-extrabold text-[clamp(2rem,4vw,3.35rem)] text-[#1E3A5F] tracking-tight leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Start an Operations Engagement<span className="text-[#0EA5E9]">.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#1E3A5F]/80 leading-relaxed max-w-2xl">
            Partner directly with Russell Nacion Taga-an for high-volume Shopify catalog architecture, multi-channel Home Depot / WooCommerce pipelines, and compliant TikTok Shop execution.
          </p>
        </div>

        {/* Contextual Reference Banner when routed from a specific Work Project */}
        {initialContext?.projectTitle && (
          <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#0EA5E9]/50 text-xs sm:text-sm text-[#1E3A5F] shadow-2xs">
            <span className="font-semibold text-[#2D5D86]">Referenced Case Study:</span>
            <span className="font-urbanist font-extrabold text-[#1E3A5F]">
              {initialContext.projectTitle}
            </span>
            {onClearContext && (
              <button
                type="button"
                onClick={onClearContext}
                aria-label="Clear referenced project"
                className="p-1 rounded-lg hover:bg-[#EFF6FB] text-[#5A7A98] hover:text-[#1E3A5F] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </section>

      {/* Main 2-Column Layout: Inquiry Builder (Left 7) + Direct Contact & Execution Specs (Right 5) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* LEFT COLUMN: Interactive Project Inquiry Studio */}
        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#BCD5E6] shadow-sm p-5 sm:p-8 space-y-6">
          <div className="space-y-1 pb-4 border-b border-[#D9E7F1]">
            <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F] tracking-tight">
              Project & Role Brief
            </h2>
            <p className="text-xs sm:text-sm text-[#5A7A98]">
              Select your engagement model and operational priorities to prepare a direct inquiry.
            </p>
          </div>

          <form id="hire-page-form" onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Engagement Model Segmented Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#1E3A5F]">
                01. Engagement Model
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ENGAGEMENT_MODELS.map((model) => {
                  const isActive = engagementModel === model.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => setEngagementModel(model.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border text-center min-h-[42px] ${
                        isActive
                          ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] shadow-xs'
                          : 'bg-[#F4F8FB] hover:bg-[#EAF2F9] text-[#1E3A5F] border-[#BCD5E6]'
                      }`}
                    >
                      {model.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Focus Scope Multi-Select Buttons */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#1E3A5F]">
                02. Core Operational Scope
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {FOCUS_SCOPES.map((scope) => {
                  const isSelected = selectedScopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => toggleScope(scope)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center justify-between gap-2 text-left min-h-[42px] ${
                        isSelected
                          ? 'bg-[#E0F2FE] text-[#0369A1] border-[#0EA5E9]'
                          : 'bg-white hover:bg-[#F4F8FB] text-[#2D5D86] border-[#BCD5E6]'
                      }`}
                    >
                      <span className="truncate">{scope}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Contact & Storefront Inputs */}
            <div className="space-y-4 pt-2 border-t border-[#D9E7F1]">
              <div className="text-xs font-bold text-[#1E3A5F]">03. Store & Contact Information</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-name" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="hire-name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="hire-email" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="hire-email"
                    type="email"
                    required
                    placeholder="sarah@brand.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-company" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                    Brand / Company Name
                  </label>
                  <input
                    id="hire-company"
                    type="text"
                    placeholder="e.g. Willow Bath & Vanity"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="hire-url" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                    Storefront / Marketplace URL
                  </label>
                  <input
                    id="hire-url"
                    type="text"
                    placeholder="https://yourstore.com"
                    value={formData.storeUrl}
                    onChange={(e) => setFormData({ ...formData, storeUrl: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-catalog" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                    Estimated Catalog Size
                  </label>
                  <select
                    id="hire-catalog"
                    value={catalogSize}
                    onChange={(e) => setCatalogSize(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all"
                  >
                    {CATALOG_TIERS.map((tier) => (
                      <option key={tier} value={tier}>
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="hire-timezone" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                    Preferred Schedule / Timezone
                  </label>
                  <input
                    id="hire-timezone"
                    type="text"
                    placeholder="e.g. EST 9am–5pm, PST, Async"
                    value={formData.timezone}
                    onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hire-message" className="text-xs font-semibold text-[#2D5D86] block mb-1.5">
                  Project Goals & Operational Notes *
                </label>
                <textarea
                  id="hire-message"
                  required
                  rows={4}
                  placeholder="Describe your sales channels, SKU volume, current catalog or TikTok Shop challenges, and target start timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F8FBFD] border border-[#BCD5E6] text-sm text-[#1E3A5F] focus:outline-none focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 transition-all resize-y"
                />
              </div>
            </div>

            {sentSuccess && (
              <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#0EA5E9] text-[#0369A1] text-xs sm:text-sm flex items-center gap-2.5 font-semibold">
                <Check className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <span>
                  Your email client has been opened with your formatted inquiry. You can also copy the brief below if you prefer webmail.
                </span>
              </div>
            )}

            {/* Submit & Copy Brief Controls */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="btn-border-wrap">
                  <button
                    id="submit-hire-page-btn"
                    type="submit"
                    className="btn-start cursor-pointer px-6 py-3 text-sm font-bold whitespace-nowrap"
                  >
                    <Send className="w-4 h-4 relative z-10 text-[#7DD3FC]" />
                    <span className="relative z-10">Send Project Inquiry</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('brief', buildInquiryText())}
                  className="px-4 py-3 rounded-full bg-[#F4F8FB] hover:bg-[#EAF2F9] border border-[#BCD5E6] text-xs sm:text-sm font-bold text-[#1E3A5F] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedField === 'brief' ? (
                    <>
                      <Check className="w-4 h-4 text-[#0EA5E9]" />
                      <span>Brief Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#5A7A98]" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#5A7A98] font-medium">
                <Clock className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" />
                <span>Async text & email preferred</span>
              </div>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Direct Contact Channels, Onboarding Flow & Infrastructure */}
        <div className="lg:col-span-5 space-y-6">
          {/* Direct Async Channels Card */}
          <div className="rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-2xs p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-urbanist font-extrabold text-lg sm:text-xl text-[#1E3A5F] tracking-tight">
                Direct Async Channels
              </h2>
              <p className="text-xs text-[#5A7A98] mt-0.5">
                Reach out directly via email, WhatsApp, or verified contractor profiles.
              </p>
            </div>

            <div className="space-y-2.5">
              {/* Email Row */}
              <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#5A7A98]">Direct Email</div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-bold text-[#1E3A5F] hover:text-[#0EA5E9] truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#EAF2F9] border border-[#BCD5E6] text-xs font-bold text-[#1E3A5F] cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Phone / WhatsApp Row */}
              <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#5A7A98]">Phone & WhatsApp</div>
                    <a
                      href="https://wa.me/639296937829"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-bold text-[#1E3A5F] hover:text-[#0EA5E9] truncate block tabular-nums"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#EAF2F9] border border-[#BCD5E6] text-xs font-bold text-[#1E3A5F] cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Location Row */}
              <div className="p-3.5 rounded-xl bg-[#F4F8FB] border border-[#BCD5E6] flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#5A7A98]">Operating Base</div>
                  <div className="text-xs sm:text-sm font-bold text-[#1E3A5F]">
                    {PERSONAL_INFO.location} · {PERSONAL_INFO.availabilityDetails}
                  </div>
                </div>
              </div>
            </div>

            {/* External Profiles */}
            <div className="pt-2 border-t border-[#D9E7F1] flex flex-wrap items-center gap-2.5">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl bg-[#F4F8FB] hover:bg-[#EAF2F9] border border-[#BCD5E6] text-xs font-bold text-[#1E3A5F] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0EA5E9]" />
              </a>
              <a
                href={PERSONAL_INFO.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl bg-[#F4F8FB] hover:bg-[#EAF2F9] border border-[#BCD5E6] text-xs font-bold text-[#1E3A5F] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Upwork</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0EA5E9]" />
              </a>
              <button
                type="button"
                onClick={onGoToWork}
                className="flex-1 min-w-[120px] py-2.5 px-3.5 rounded-xl bg-[#F4F8FB] hover:bg-[#EAF2F9] border border-[#BCD5E6] text-xs font-bold text-[#1E3A5F] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View Work</span>
              </button>
            </div>
          </div>

          {/* 3-Step Engagement Workflow */}
          <div className="rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-2xs p-5 sm:p-6 space-y-4">
            <h2 className="font-urbanist font-extrabold text-lg sm:text-xl text-[#1E3A5F] tracking-tight">
              How Onboarding Works
            </h2>
            <ol className="divide-y divide-[#D9E7F1]">
              <li className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="font-urbanist font-extrabold text-sm text-[#1E3A5F]">
                  <span className="font-mono text-[#0EA5E9] mr-2">01.</span>
                  <span>Async Scope & Catalog Review</span>
                </div>
                <p className="text-xs text-[#5A7A98] leading-relaxed pl-6">
                  You share store access or sample flat-files; I reply within 12–24 hours with a clean timeline and throughput plan.
                </p>
              </li>
              <li className="py-3 space-y-1">
                <div className="font-urbanist font-extrabold text-sm text-[#1E3A5F]">
                  <span className="font-mono text-[#0EA5E9] mr-2">02.</span>
                  <span>SOP & Schema Alignment</span>
                </div>
                <p className="text-xs text-[#5A7A98] leading-relaxed pl-6">
                  We lock in metafield schemas, TikTok compliance checklists, and QA milestones before bulk publishing begins.
                </p>
              </li>
              <li className="py-3 last:pb-0 space-y-1">
                <div className="font-urbanist font-extrabold text-sm text-[#1E3A5F]">
                  <span className="font-mono text-[#0EA5E9] mr-2">03.</span>
                  <span>High-Velocity Execution</span>
                </div>
                <p className="text-xs text-[#5A7A98] leading-relaxed pl-6">
                  Consistent daily SKU throughput (up to 400–600/day with 4-VA pod option), clean reporting, and zero-downtime ops.
                </p>
              </li>
            </ol>
          </div>

          {/* Workstation & Continuity Assurance Card (Steel Navy Anchor) */}
          <div className="rounded-2xl bg-[#1E3A5F] text-white p-5 sm:p-6 shadow-md space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#7DD3FC]">Operational Readiness</div>
              <h3 className="font-urbanist font-extrabold text-lg tracking-tight">
                Dual-Machine & Dual-ISP Redundancy
              </h3>
            </div>

            <div className="space-y-3 text-xs text-[#BAE6FD]">
              <div className="flex items-start gap-2.5">
                <Laptop className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{PERSONAL_INFO.equipment}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Wifi className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{PERSONAL_INFO.internet}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 flex items-start gap-2 text-[11px] text-[#BAE6FD]/85 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" />
              <span>
                All inquiries are handled confidentially under RA 10173 & strict client NDA standards.{' '}
                <button
                  type="button"
                  onClick={() => onOpenPolicies?.('privacy')}
                  className="underline underline-offset-2 text-white hover:text-[#7DD3FC] cursor-pointer"
                >
                  Privacy & NDA Policy
                </button>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
