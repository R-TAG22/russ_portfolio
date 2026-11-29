import React, { useState, useEffect } from 'react';
import { ChevronRight, Mail } from 'lucide-react';
import { PERSONAL_INFO, METRICS } from '../data/portfolioData';

interface HeroLeftProps {
  onOpenHire: () => void;
}

const FULL_TEXT = 'Scale Your E-Commerce Store.';
const HIGHLIGHT_START_INDEX = 11; // "Scale Your " | "E-Commerce Store."

export const HeroLeft: React.FC<HeroLeftProps> = ({ onOpenHire }) => {
  const [typedLength, setTypedLength] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let currentIdx = 0;
      const interval = setInterval(() => {
        currentIdx += 1;
        setTypedLength(currentIdx);
        if (currentIdx >= FULL_TEXT.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 30);

      return () => clearInterval(interval);
    }, 300);

    return () => clearTimeout(startTimeout);
  }, []);

  const typedMainText = FULL_TEXT.slice(0, Math.min(typedLength, HIGHLIGHT_START_INDEX));
  const typedHighlightText =
    typedLength > HIGHLIGHT_START_INDEX ? FULL_TEXT.slice(HIGHLIGHT_START_INDEX, typedLength) : '';

  return (
    <div
      id="hero-left-section"
      className="flex-none lg:flex-[1_1_48%] xl:flex-[0_1_640px] w-full min-w-0 max-w-[660px] pt-1 sm:pt-3 lg:pt-4 flex flex-col items-start z-20 animate-fade-up font-inter"
      style={{
        animationDuration: '0.8s',
        animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Remote Availability Status Badge */}
      <div
        id="hero-availability-badge"
        className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white/90 border border-[#BCD5E6] shadow-xs text-[11px] sm:text-xs font-bold text-[#1E3A5F] mb-2 sm:mb-3 select-none backdrop-blur-xs"
      >
        <span className="w-2 h-2 rounded-full bg-[#0EA5E9] shadow-[0_0_8px_#38BDF8] animate-pulse shrink-0" />
        <span>Available for E-Commerce Operations Roles</span>
      </div>

      {/* Client Magnet Typewriter Heading */}
      <h1
        id="hero-main-heading"
        className="font-urbanist font-extrabold text-[clamp(1.85rem,4.6vw,3.5rem)] leading-[1.08] tracking-[-0.03em] min-h-[2.25em] w-full"
        style={{ textWrap: 'balance' }}
      >
        <span className="text-[#1E3A5F]">{typedMainText}</span>
        <span className="text-[#2D5D86]">{typedHighlightText}</span>
        {/* Blinking cursor in translucent electric cyan */}
        <span
          id="typing-cursor"
          className={`inline-block w-[3.5px] h-[0.85em] ml-1 bg-[#0EA5E9] align-middle ${
            isTyping ? 'animate-blink' : 'opacity-80 animate-blink'
          }`}
          aria-hidden="true"
        />
      </h1>

      {/* Intro Description */}
      <p
        id="hero-intro-text"
        className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-[#1E3A5F]/85 font-medium leading-relaxed max-w-xl"
      >
        {PERSONAL_INFO.intro}
      </p>

      {/* Action CTA Button: Hire Me with Conic Steel Blue & Ice Cyan Border */}
      <div
        id="start-project-container"
        className="mt-4 sm:mt-5 flex items-center gap-4 animate-fade-up"
        style={{
          animationDelay: '0.2s',
          animationFillMode: 'forwards',
          animationDuration: '0.6s',
          animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div id="start-project-border-wrap" className="btn-border-wrap">
          <button
            id="start-project-btn"
            type="button"
            onClick={onOpenHire}
            className="btn-start cursor-pointer group px-6 sm:px-7 py-2.5 sm:py-3 select-none whitespace-nowrap"
          >
            <span className="relative z-10 font-bold text-sm sm:text-base flex items-center gap-2 text-white">
              <Mail className="w-4 h-4 text-[#7DD3FC]" />
              <span>Hire Me</span>
            </span>
            <ChevronRight className="w-5 h-5 text-white relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Bottom Live Metrics */}
      <div
        id="hero-metrics-grid"
        className="mt-5 sm:mt-6 pt-3 border-t border-[#BCD5E6]/70 grid grid-cols-3 gap-2.5 sm:gap-5 w-full max-w-lg animate-fade-up"
        style={{
          animationDelay: '0.4s',
          animationFillMode: 'forwards',
          animationDuration: '0.6s',
          animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {METRICS.map((m) => (
          <div key={m.id} id={`metric-${m.id}`} className="space-y-0.5 min-w-0">
            <div className="font-urbanist font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#1E3A5F] tracking-tight tabular-nums leading-none">
              <span>{m.value}</span>
            </div>
            <div className="text-[10.5px] sm:text-xs font-bold text-[#2D5D86] leading-tight">
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
