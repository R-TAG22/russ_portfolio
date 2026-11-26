import React, { useState, useEffect, useCallback } from 'react';
import defaultAboutPhoto from '../assets/images/regenerated_image_1788105382320.jpg';
import secondaryAboutPhoto from '../assets/images/regenerated_image_1788104909192.png';

export interface AboutPortraitSlide {
  id: string;
  src: string;
  alt: string;
  imageClassName?: string;
}

/**
 * Add or replace your About page portrait photos in this array.
 * Supports local imported assets or direct / GitHub image URLs.
 */
export const ABOUT_PORTRAIT_SLIDES: AboutPortraitSlide[] = [
  {
    id: 'about-slide-1',
    src: defaultAboutPhoto,
    alt: 'Russell Taga-an - Studio Portrait',
    imageClassName: 'object-[50%_22%] scale-105',
  },
  {
    id: 'about-slide-2',
    src: secondaryAboutPhoto,
    alt: 'Russell Taga-an - Editorial Portrait',
    imageClassName: 'object-[50%_14%] scale-125',
  },
];

const normalizeImageUrl = (url: string): string => {
  const trimmed = url.trim();
  const githubBlobMatch = trimmed.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i
  );
  if (githubBlobMatch) {
    const [, owner, repo, path] = githubBlobMatch;
    return `https://raw.githubusercontent.com/${owner}/${repo}/${path}`;
  }
  return trimmed;
};

interface AboutPortraitProps {
  className?: string;
  enableRandomShapeInteraction?: boolean;
  slides?: AboutPortraitSlide[];
  intervalMs?: number;
}

export const AboutPortrait: React.FC<AboutPortraitProps> = ({
  className = 'w-[500px] h-[500px]',
  slides = ABOUT_PORTRAIT_SLIDES,
  intervalMs = 3600,
}) => {
  const validSlides = slides.length > 0 ? slides : ABOUT_PORTRAIT_SLIDES;
  const hasMultiple = validSlides.length > 1;

  // Infinite forward-sliding track appends a clone of the first slide at the end
  const trackSlides = hasMultiple
    ? [...validSlides, { ...validSlides[0], id: `${validSlides[0].id}-clone` }]
    : validSlides;

  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  // Reset cleanly if slides array length changes
  useEffect(() => {
    setIsTransitionEnabled(false);
    setTrackIndex(0);
  }, [validSlides.length]);

  // Re-enable CSS transition right after an instant reset to slide 0
  useEffect(() => {
    if (!isTransitionEnabled) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitionEnabled(true));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitionEnabled]);

  // Automatic horizontal sliding timer (pauses on hover & respects prefers-reduced-motion)
  useEffect(() => {
    if (!hasMultiple || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setTrackIndex((prev) => {
        if (prev >= validSlides.length) {
          setIsTransitionEnabled(false);
          return 0;
        }
        setIsTransitionEnabled(true);
        return prev + 1;
      });
    }, Math.max(1800, intervalMs));

    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused, intervalMs, validSlides.length]);

  const handleTransitionEnd = useCallback(() => {
    if (hasMultiple && trackIndex >= validSlides.length) {
      setIsTransitionEnabled(false);
      setTrackIndex(0);
    }
  }, [hasMultiple, trackIndex, validSlides.length]);

  const activeDotIndex = hasMultiple ? trackIndex % validSlides.length : 0;

  return (
    <div
      id="about-portrait-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative isolate flex items-center justify-center select-none group ${className}`}
    >
      {/* Layer 0: Ambient Liquid Translucent Cyan & Steel Blue Glow tightly hugging morphing contour */}
      <div
        className="absolute inset-2 bg-gradient-to-tr from-[#38BDF8]/28 via-[#0EA5E9]/20 to-[#1E3A5F]/15 blur-xl -z-20 animate-hero-morph pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {/* Layer 1: Liquid Steel Blue & Ice Cyan Outer Frame with Random Shape Changing Animation */}
      <div
        className="absolute inset-[-4px] bg-gradient-to-br from-[#38BDF8] via-[#1E3A5F] to-[#7DD3FC] opacity-80 -z-10 shadow-[0_12px_30px_rgba(30,58,95,0.22)] animate-hero-morph pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />

      {/* Layer 2: Main Portrait Frame with Continuous Arrowless Auto-Slide Carousel */}
      <div
        className="relative w-full h-full overflow-hidden shadow-2xl border-4 border-white bg-white transition-transform duration-500 ease-out group-hover:scale-[1.02] animate-hero-morph"
        style={{ backgroundColor: '#FFFFFF' }}
        aria-roledescription="carousel"
        aria-label="Russell Taga-an photo carousel"
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          className="flex w-full h-full will-change-transform"
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            transition: isTransitionEnabled
              ? 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
        >
          {trackSlides.map((slide) => {
            const resolvedSrc = failedSrcs[slide.src]
              ? defaultAboutPhoto
              : normalizeImageUrl(slide.src);

            return (
              <div
                key={slide.id}
                className="w-full h-full shrink-0 bg-white overflow-hidden"
              >
                <img
                  src={resolvedSrc}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (slide.src !== defaultAboutPhoto) {
                      setFailedSrcs((prev) => ({ ...prev, [slide.src]: true }));
                    }
                  }}
                  className={`w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-110 bg-white pointer-events-none ${
                    slide.imageClassName || 'object-[50%_22%] scale-105'
                  }`}
                  style={{ backgroundColor: '#ffffff' }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Minimal passive progress indicators below frame (zero arrows) */}
      {hasMultiple && (
        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center gap-1.5 pointer-events-none"
          aria-hidden="true"
        >
          {validSlides.map((slide, idx) => (
            <span
              key={slide.id}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                activeDotIndex === idx
                  ? 'w-6 bg-[#0EA5E9]'
                  : 'w-1.5 bg-[#BCD5E6]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
