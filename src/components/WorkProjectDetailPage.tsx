import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Hexagon,
  Layers,
  ShieldCheck,
  Briefcase,
  Clock,
  Globe,
} from 'lucide-react';
import { WorkProject, WorkImageItem } from './WorkPage';
import { getCaseStudyDetail } from '../data/workCaseStudies';
import { PolicyTabId } from './LegalPoliciesPage';

export interface HirePrefillContext {
  projectTitle?: string;
  service?: string;
  note?: string;
}

interface WorkProjectDetailPageProps {
  project: WorkProject;
  allProjects: WorkProject[];
  onBackToWork: () => void;
  onSelectProject: (project: WorkProject) => void;
  onOpenHire: (context?: HirePrefillContext) => void;
  onOpenPolicies?: (policy?: PolicyTabId) => void;
}

export const WorkProjectDetailPage: React.FC<WorkProjectDetailPageProps> = ({
  project,
  allProjects,
  onBackToWork,
  onSelectProject,
  onOpenHire,
  onOpenPolicies,
}) => {
  const detail = getCaseStudyDetail(project);

  const galleryImages: WorkImageItem[] =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ url: project.imageUrl, caption: project.title, tag: 'Storefront Overview' }];

  const [activeSlide, setActiveSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Reset slide state when switching between projects
  useEffect(() => {
    setActiveSlide(0);
    setLightboxOpen(false);
  }, [project.id]);

  // Keyboard shortcuts for gallery lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % galleryImages.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, galleryImages.length]);

  const currentImage = galleryImages[activeSlide] || galleryImages[0];
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects.length > 1
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  const markImageFailed = (url: string) => {
    setFailedImages((prev) => ({ ...prev, [url]: true }));
  };

  return (
    <main
      id="work-project-detail-page"
      className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-5 sm:py-8 flex-1 flex flex-col gap-6 sm:gap-8 lg:gap-10 animate-fade-up font-inter text-[#1E3A5F]"
      style={{
        animationDuration: '0.4s',
        animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#BCD5E6]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToWork}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#EFF6FB] border border-[#BCD5E6] hover:border-[#1E3A5F] text-xs sm:text-sm font-bold text-[#1E3A5F] transition-all shadow-2xs cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#0EA5E9]" />
            <span>Back to Work</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#5A7A98] font-medium truncate">
            <span className="truncate">{detail.sector}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E3A5F] font-semibold truncate">{project.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#EFF6FB] border border-[#BCD5E6] hover:border-[#0EA5E9] text-xs sm:text-sm font-bold text-[#1E3A5F] transition-all whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#0EA5E9]" />
              <span>Visit Live Store</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5A7A98]" />
            </a>
          )}
        </div>
      </div>

      {/* Hero Split Section: Project Brief (Left) + Browser Showcase Frame (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        {/* Left: Editorial Overview & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#2D5D86]">
              <span>{detail.sector}</span>
              <span aria-hidden="true" className="text-[#BCD5E6]">·</span>
              <span className="font-mono text-[#0EA5E9]">{project.domainUrl}</span>
            </div>

            <h1
              className="font-urbanist font-extrabold text-[clamp(1.85rem,3.4vw,3rem)] text-[#1E3A5F] tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {project.title}
            </h1>

            <p className="text-xs sm:text-sm font-bold text-[#2D5D86] tracking-wide leading-relaxed">
              {project.subtitle}
            </p>

            <p className="text-sm sm:text-[15px] text-[#1E3A5F]/85 leading-relaxed">
              {detail.summaryLead}
            </p>

            {/* Unboxed Metadata Specification Row */}
            <div className="pt-3 border-t border-[#BCD5E6]/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#5A7A98] font-semibold">
                  <Briefcase className="w-3.5 h-3.5 text-[#0EA5E9]" />
                  <span>Engagement Role</span>
                </div>
                <div className="font-bold text-[#1E3A5F]">{detail.role}</div>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#5A7A98] font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#0EA5E9]" />
                  <span>Scope & Timeline</span>
                </div>
                <div className="font-bold text-[#1E3A5F]">{detail.timeline}</div>
              </div>
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="btn-border-wrap">
              <button
                type="button"
                onClick={() =>
                  onOpenHire({
                    projectTitle: project.title,
                    service: detail.hireService,
                    note: detail.hireNote,
                  })
                }
                className="btn-start cursor-pointer px-6 py-3 text-xs sm:text-sm font-bold whitespace-nowrap"
              >
                <span className="relative z-10">Request Similar Architecture</span>
                <ArrowRight className="w-4 h-4 relative z-10 text-[#7DD3FC]" />
              </button>
            </div>

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-white hover:bg-[#EFF6FB] border-2 border-[#BCD5E6] hover:border-[#1E3A5F] text-[#1E3A5F] font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Open {project.domainUrl}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0EA5E9]" />
              </a>
            )}
          </div>
        </div>

        {/* Right: Browser Window Visual Proof Stage */}
        <div className="lg:col-span-7 flex flex-col gap-3 min-w-0">
          <div className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#BCD5E6] shadow-md overflow-hidden flex flex-col flex-1">
            {/* macOS Browser Frame Chrome */}
            <div className="bg-[#F8FBFD] border-b border-[#BCD5E6]/80 px-4 py-2.5 flex items-center justify-between gap-3 select-none">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              </div>

              <div className="px-3 py-1 rounded-full bg-white border border-[#BCD5E6]/90 text-[11px] font-mono text-[#2D5D86] flex items-center gap-1.5 truncate max-w-[60%]">
                <Hexagon className="w-3 h-3 text-[#0EA5E9] shrink-0" />
                <span className="truncate">{project.domainUrl}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2D5D86] hover:text-[#0EA5E9] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                title="Expand preview fullscreen"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Expand</span>
              </button>
            </div>

            {/* Active Proof Media Stage */}
            <div
              onClick={() => setLightboxOpen(true)}
              className="relative aspect-[16/10] w-full flex-1 bg-[#1E3A5F] overflow-hidden cursor-zoom-in group"
            >
              {!failedImages[currentImage.url] ? (
                <img
                  key={currentImage.url}
                  src={currentImage.url}
                  alt={currentImage.caption || project.title}
                  onError={() => markImageFailed(currentImage.url)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1E3A5F] via-[#2D5D86] to-[#0F2744] text-white">
                  <Layers className="w-10 h-10 text-[#38BDF8] mb-3" />
                  <div className="font-urbanist font-extrabold text-xl tracking-tight">{project.title}</div>
                  <div className="text-xs font-mono text-[#BAE6FD] mt-1">{project.domainUrl}</div>
                </div>
              )}

              {/* Bottom Caption Scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F243D]/90 via-[#0F243D]/45 to-transparent px-4 sm:px-5 pt-10 pb-3.5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  {currentImage.tag && (
                    <div className="text-[11px] font-semibold text-[#7DD3FC] mb-0.5">
                      {currentImage.tag}
                    </div>
                  )}
                  <p className="text-xs sm:text-sm font-medium text-white truncate">
                    {currentImage.caption}
                  </p>
                </div>
                {galleryImages.length > 1 && (
                  <span className="text-[11px] font-mono font-semibold text-white/90 shrink-0 tabular-nums">
                    {activeSlide + 1} / {galleryImages.length}
                  </span>
                )}
              </div>

              {/* Prev / Next Controls */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project image"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1E3A5F]/80 hover:bg-[#1E3A5F] text-white border border-white/25 flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project image"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlide((prev) => (prev + 1) % galleryImages.length);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1E3A5F]/80 hover:bg-[#1E3A5F] text-white border border-white/25 flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Interactive Thumbnail Strip (when multiple gallery captures exist) */}
          {galleryImages.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {galleryImages.map((img, idx) => (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`relative w-24 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer bg-[#1E3A5F] ${
                    activeSlide === idx
                      ? 'border-[#0EA5E9] shadow-sm opacity-100'
                      : 'border-[#BCD5E6] opacity-70 hover:opacity-100'
                  }`}
                >
                  {!failedImages[img.url] ? (
                    <img
                      src={img.url}
                      alt={img.caption}
                      onError={() => markImageFailed(img.url)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-[#7DD3FC]">
                      View {idx + 1}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full-Width 4-Column Quantitative Proof Strip */}
      <section
        aria-label="Verified Performance Outcomes"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {detail.kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-2xs flex flex-col justify-between gap-1.5"
          >
            <div className="font-urbanist font-extrabold text-2xl sm:text-3xl text-[#1E3A5F] tracking-tight tabular-nums">
              {kpi.value}
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#2D5D86]">{kpi.label}</div>
            <div className="text-[11px] sm:text-xs text-[#5A7A98] leading-snug">{kpi.context}</div>
          </div>
        ))}
      </section>

      {/* Deep-Dive Case Study Content: 2-Column Responsive Architecture */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Challenge + 3-Phase Architectural Solution */}
        <div className="lg:col-span-7 space-y-6">
          {/* Challenge Block */}
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-2xs space-y-3">
            <div className="text-xs font-semibold text-[#0EA5E9]">Operational Context</div>
            <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F] tracking-tight">
              {detail.challengeTitle}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#1E3A5F]/85 leading-relaxed">
              {detail.challengeBody}
            </p>
          </div>

          {/* 3-Phase Execution Blueprint */}
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-2xs space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#0EA5E9]">Architecture & Execution</div>
              <h2 className="font-urbanist font-extrabold text-xl sm:text-2xl text-[#1E3A5F] tracking-tight">
                How the System Was Built
              </h2>
            </div>

            <div className="divide-y divide-[#D9E7F1]">
              {detail.phases.map((phase) => (
                <div key={phase.step} className="py-4 first:pt-1 last:pb-0 space-y-1.5">
                  <h3 className="font-urbanist font-extrabold text-base sm:text-lg text-[#1E3A5F]">
                    <span className="font-mono text-[#0EA5E9] mr-2 tabular-nums">{phase.step}.</span>
                    <span>{phase.title}</span>
                  </h3>
                  <p className="text-sm text-[#1E3A5F]/80 leading-relaxed pl-0 sm:pl-7">
                    {phase.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Verified Deliverables, Stack & CTA Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Verified Deliverables */}
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-[#BCD5E6] shadow-2xs space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#0EA5E9]">Key Outcomes</div>
              <h2 className="font-urbanist font-extrabold text-lg sm:text-xl text-[#1E3A5F] tracking-tight">
                Verified Deliverables
              </h2>
            </div>

            <ul className="space-y-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#1E3A5F]/90 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Clean unboxed technical stack list */}
            <div className="pt-4 border-t border-[#D9E7F1] space-y-2">
              <div className="text-xs font-bold text-[#2D5D86]">Platforms & Technical Tooling</div>
              <p className="text-xs sm:text-sm text-[#5A7A98] font-medium leading-relaxed">
                {detail.operationalTools.join(' · ')}
              </p>
            </div>
          </div>

          {/* Tailored Hire CTA Card in Signature Steel Navy */}
          <div className="p-5 sm:p-7 rounded-2xl bg-[#1E3A5F] text-white shadow-md space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#7DD3FC]">Ready to Scale Your Store?</div>
              <h3 className="font-urbanist font-extrabold text-xl sm:text-2xl tracking-tight leading-snug">
                Need similar results for your catalog or storefront?
              </h3>
              <p className="text-xs sm:text-sm text-[#BAE6FD]/90 leading-relaxed">
                Share your platform, SKU volume, and timeline. Russell responds directly within 12–24 hours with a practical execution plan.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenHire({
                  projectTitle: project.title,
                  service: detail.hireService,
                  note: detail.hireNote,
                })
              }
              className="w-full py-3 px-5 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F243D] font-extrabold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Start a Project Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 border-t border-white/15 flex items-start gap-2 text-[11px] text-[#BAE6FD]/80 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" />
              <span>
                Metrics are sanitized per NDA guidelines.{' '}
                <button
                  type="button"
                  onClick={() => onOpenPolicies?.('nda')}
                  className="underline underline-offset-2 text-white hover:text-[#7DD3FC] cursor-pointer"
                >
                  Read Fair Use & NDA Policy
                </button>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Next / Previous Project Navigation */}
      {(prevProject || nextProject) && (
        <nav
          aria-label="Other Portfolio Projects"
          className="pt-6 border-t border-[#BCD5E6] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevProject && (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="p-4 sm:p-5 rounded-2xl bg-white hover:bg-[#EFF6FB] border border-[#BCD5E6] hover:border-[#1E3A5F] transition-all text-left flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-semibold text-[#5A7A98] flex items-center gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5 text-[#0EA5E9] transition-transform group-hover:-translate-x-1" />
                  <span>Previous Project</span>
                </div>
                <div className="font-urbanist font-extrabold text-base sm:text-lg text-[#1E3A5F] truncate">
                  {prevProject.title}
                </div>
                <div className="text-xs text-[#2D5D86] truncate">{prevProject.domainUrl}</div>
              </div>
            </button>
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="p-4 sm:p-5 rounded-2xl bg-white hover:bg-[#EFF6FB] border border-[#BCD5E6] hover:border-[#1E3A5F] transition-all text-right flex items-center justify-end gap-4 cursor-pointer group"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-semibold text-[#5A7A98] flex items-center justify-end gap-1.5">
                  <span>Next Project</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0EA5E9] transition-transform group-hover:translate-x-1" />
                </div>
                <div className="font-urbanist font-extrabold text-base sm:text-lg text-[#1E3A5F] truncate">
                  {nextProject.title}
                </div>
                <div className="text-xs text-[#2D5D86] truncate">{nextProject.domainUrl}</div>
              </div>
            </button>
          )}
        </nav>
      )}

      {/* Fullscreen Lightbox Overlay */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
          className="fixed inset-0 z-50 bg-[#0B192C]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white gap-4">
              <div className="min-w-0">
                <div className="font-urbanist font-bold text-base sm:text-lg truncate">
                  {project.title}
                </div>
                <div className="text-xs text-[#BAE6FD] truncate">{currentImage.caption}</div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {!failedImages[currentImage.url] ? (
                <img
                  src={currentImage.url}
                  alt={currentImage.caption}
                  onError={() => markImageFailed(currentImage.url)}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[76vh] object-contain rounded-2xl border border-white/20 shadow-2xl"
                />
              ) : (
                <div className="w-full max-w-2xl aspect-[16/10] rounded-2xl bg-[#1E3A5F] border border-white/20 flex flex-col items-center justify-center text-white p-8">
                  <Layers className="w-10 h-10 text-[#38BDF8] mb-2" />
                  <div className="font-urbanist font-bold text-lg">{project.title}</div>
                </div>
              )}

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
                    }
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/25 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % galleryImages.length)}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/25 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
