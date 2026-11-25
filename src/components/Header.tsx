import React, { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { RussellLogo } from './RussellLogo';
import { contentService } from '../cms/services/ContentServiceFactory';

interface HeaderProps {
  activeTab: 'home' | 'about' | 'work' | 'work-detail' | 'blog' | 'hire' | 'policies' | 'legal' | 'cms';
  onSelectTab: (tab: 'home' | 'about' | 'work' | 'blog' | 'hire' | 'policies' | 'legal' | 'cms') => void;
  onOpenHire: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenHire,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customLogoUrl, setCustomLogoUrl] = useState<string>('');
  const [hiddenPages, setHiddenPages] = useState<Record<string, boolean>>({});
  const [isBlogHidden, setIsBlogHidden] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [globals, pages] = await Promise.all([
          contentService.getGlobals(),
          contentService.listPages(),
        ]);
        if (globals?.header?.logoUrl) {
          setCustomLogoUrl(globals.header.logoUrl);
        }
        setIsBlogHidden(!!globals?.isBlogHidden);
        if (pages && Array.isArray(pages)) {
          const map: Record<string, boolean> = {};
          pages.forEach((p) => {
            map[p.slug] = !!p.isHidden;
          });
          setHiddenPages(map);
        }
      } catch {
        // Fallback
      }
    };
    loadData();

    const handleGlobalsUpdate = () => loadData();
    const handlePagesUpdate = () => loadData();
    window.addEventListener('content_service_globals_updated', handleGlobalsUpdate);
    window.addEventListener('content_service_pages_updated', handlePagesUpdate);
    return () => {
      window.removeEventListener('content_service_globals_updated', handleGlobalsUpdate);
      window.removeEventListener('content_service_pages_updated', handlePagesUpdate);
    };
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isWorkActive = activeTab === 'work' || activeTab === 'work-detail';
  const isHireActive = activeTab === 'hire';

  return (
    <header
      id="main-header"
      className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-2.5 sm:py-3 lg:py-4 flex items-center justify-between gap-3 sm:gap-6 relative z-30 font-inter shrink-0"
    >
      {/* Left: Russell Brand Monogram Logo + Wordmark */}
      <div id="header-left" className="flex items-center min-w-0 shrink-0">
        <button
          id="brand-logo-btn"
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onSelectTab('home');
          }}
          className="group select-none cursor-pointer bg-transparent border-0 p-0 text-left flex items-center gap-2 sm:gap-3 lg:gap-4"
          title="Russell Taga-an Portfolio Home"
        >
          <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-[96px] lg:h-[96px] xl:w-[112px] xl:h-[112px] flex-none flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            {customLogoUrl ? (
              <img
                src={customLogoUrl}
                alt="Brand Logo"
                className="w-full h-full object-contain drop-shadow-[0_4px_16px_rgba(56,189,248,0.45)]"
              />
            ) : (
              <RussellLogo className="w-full h-full drop-shadow-[0_4px_16px_rgba(56,189,248,0.45)]" />
            )}
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-urbanist font-extrabold text-xl sm:text-2xl lg:text-3xl tracking-tight text-[#1E3A5F] transition-colors leading-tight whitespace-nowrap">
              Russell<span className="text-[#38BDF8] transition-colors group-hover:text-[#0EA5E9]">.</span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-[#5A7A98] tracking-widest uppercase whitespace-nowrap">
              Portfolio
            </span>
          </div>
        </button>
      </div>

      {/* Center: Desktop Navigation Menus (Home, About, Work, Blog) */}
      <nav
        id="desktop-nav-center"
        aria-label="Primary navigation"
        className="hidden md:flex items-center gap-1 lg:gap-1.5 p-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#BCD5E6] shadow-xs shrink-0"
      >
        {!hiddenPages['homepage'] && (
          <button
            id="nav-link-home"
            type="button"
            onClick={() => onSelectTab('home')}
            className={`px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-bold tracking-tight transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'home'
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'text-[#1E3A5F]/80 hover:text-[#1E3A5F] hover:bg-[#38BDF8]/10'
            }`}
          >
            Home
          </button>
        )}
        {!hiddenPages['about'] && (
          <button
            id="nav-link-about"
            type="button"
            onClick={() => onSelectTab('about')}
            className={`px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-bold tracking-tight transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'about'
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'text-[#1E3A5F]/80 hover:text-[#1E3A5F] hover:bg-[#38BDF8]/10'
            }`}
          >
            About
          </button>
        )}
        {!hiddenPages['work'] && (
          <button
            id="nav-link-work"
            type="button"
            onClick={() => onSelectTab('work')}
            className={`px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-bold tracking-tight transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              isWorkActive
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'text-[#1E3A5F]/80 hover:text-[#1E3A5F] hover:bg-[#38BDF8]/10'
            }`}
          >
            Work
          </button>
        )}
        {!isBlogHidden && (
          <button
            id="nav-link-blog"
            type="button"
            onClick={() => onSelectTab('blog')}
            className={`px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-bold tracking-tight transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'blog'
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'text-[#1E3A5F]/80 hover:text-[#1E3A5F] hover:bg-[#38BDF8]/10'
            }`}
          >
            Blog
          </button>
        )}
      </nav>

      {/* Right Top Corner: Hire Me button + Mobile Menu Toggle */}
      <div id="header-right" className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div
          id="join-now-wrap"
          className={`btn-border-wrap ${isHireActive ? 'ring-2 ring-[#38BDF8]/60 ring-offset-2 ring-offset-[#F4F8FB]' : ''}`}
        >
          <button
            id="hire-me-top-btn"
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenHire();
            }}
            className="btn-join cursor-pointer whitespace-nowrap"
          >
            <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7DD3FC]" />
              <span>Hire me</span>
            </span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#1E3A5F] w-11 h-11 rounded-xl bg-white/80 border border-[#BCD5E6] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-[#1E3A5F]" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-[72px] bg-[#0F243D]/35 backdrop-blur-xs z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            className="absolute top-full left-3 right-3 mt-1 bg-[#1E3A5F] text-white border border-[#38BDF8]/40 px-6 py-5 flex flex-col gap-1.5 md:hidden shadow-2xl z-50 rounded-2xl animate-fade-down backdrop-blur-md"
          >
            {!hiddenPages['homepage'] && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectTab('home');
                }}
                className={`text-left text-base font-bold transition-colors py-3 border-b border-white/10 min-h-[44px] cursor-pointer ${
                  activeTab === 'home' ? 'text-[#38BDF8]' : 'text-white'
                }`}
              >
                Home
              </button>
            )}
            {!hiddenPages['about'] && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectTab('about');
                }}
                className={`text-left text-base font-bold transition-colors py-3 border-b border-white/10 min-h-[44px] cursor-pointer ${
                  activeTab === 'about' ? 'text-[#38BDF8]' : 'text-white'
                }`}
              >
                About
              </button>
            )}
            {!hiddenPages['work'] && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectTab('work');
                }}
                className={`text-left text-base font-bold transition-colors py-3 border-b border-white/10 min-h-[44px] cursor-pointer ${
                  isWorkActive ? 'text-[#38BDF8]' : 'text-white'
                }`}
              >
                Work
              </button>
            )}
            {!isBlogHidden && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectTab('blog');
                }}
                className={`text-left text-base font-bold transition-colors py-3 border-b border-white/10 min-h-[44px] cursor-pointer ${
                  activeTab === 'blog' ? 'text-[#38BDF8]' : 'text-white'
                }`}
              >
                Blog
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenHire();
              }}
              className="text-left text-base font-bold text-[#38BDF8] transition-colors py-3 flex items-center justify-between min-h-[44px] cursor-pointer"
            >
              <span>Hire me</span>
              <span>→</span>
            </button>
          </div>
        </>
      )}
    </header>
  );
};
