import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroLeft } from './components/HeroLeft';
import { CirclesVisualization } from './components/CirclesVisualization';
import { LogoTicker } from './components/LogoTicker';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { WorkModal } from './components/WorkModal';
import { AboutPage } from './components/AboutPage';
import { WorkPage } from './components/WorkPage';
import { BlogPage } from './components/BlogPage';
import { LegalPoliciesPage, PolicyTabId } from './components/LegalPoliciesPage';
import { AuthProvider } from './cms/auth/AuthContext';
import { ProtectedAdminRoute } from './cms/auth/ProtectedAdminRoute';
import { contentService } from './cms/services/ContentServiceFactory';

type ActiveTab = 'home' | 'about' | 'work' | 'blog' | 'policies' | 'cms';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activePolicyTab, setActivePolicyTab] = useState<PolicyTabId>('fairuse');
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [hiddenPages, setHiddenPages] = useState<Record<string, boolean>>({});
  const [isBlogHidden, setIsBlogHidden] = useState(false);

  const loadVisibility = useCallback(async () => {
    try {
      const [globals, pages] = await Promise.all([
        contentService.getGlobals(),
        contentService.listPages(),
      ]);
      const blogHidden = !!globals?.isBlogHidden;
      setIsBlogHidden(blogHidden);

      const map: Record<string, boolean> = {};
      if (pages && Array.isArray(pages)) {
        pages.forEach((p) => {
          map[p.slug] = !!p.isHidden;
        });
      }
      setHiddenPages(map);

      // Ensure activeTab is not a hidden tab
      setActiveTab((current) => {
        if (current === 'policies' || current === 'cms') return current;

        const isCurrentHidden =
          (current === 'home' && map['homepage']) ||
          (current === 'about' && map['about']) ||
          (current === 'work' && map['work']) ||
          (current === 'blog' && blogHidden);

        if (!isCurrentHidden) return current;

        if (!map['homepage']) return 'home';
        if (!map['about']) return 'about';
        if (!map['work']) return 'work';
        if (!blogHidden) return 'blog';
        return 'home';
      });
    } catch {
      // Fallback
    }
  }, []);

  useEffect(() => {
    loadVisibility();
    window.addEventListener('content_service_globals_updated', loadVisibility);
    window.addEventListener('content_service_pages_updated', loadVisibility);
    return () => {
      window.removeEventListener('content_service_globals_updated', loadVisibility);
      window.removeEventListener('content_service_pages_updated', loadVisibility);
    };
  }, [loadVisibility]);

  // Check URL hash for admin mode (#admin or #cms), policies, or blog post deep links
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      const search = window.location.search.toLowerCase();

      const isAdmin =
        hash === '#admin' ||
        hash === '#/admin' ||
        hash === '#cms' ||
        hash === '#/cms' ||
        path.includes('/admin') ||
        path.includes('/cms') ||
        search.includes('admin') ||
        search.includes('cms');

      setIsAdminMode(isAdmin);

      if (!isAdmin) {
        if (hash === '#policies' || hash === '#policy' || hash === '#legal') {
          setActiveTab('policies');
        } else if (hash.startsWith('#blog') && !isBlogHidden) {
          setActiveTab('blog');
        } else if (hash === '#about' && !hiddenPages['about']) {
          setActiveTab('about');
        } else if (hash === '#work' && !hiddenPages['work']) {
          setActiveTab('work');
        } else if (hash === '#home' && !hiddenPages['homepage']) {
          setActiveTab('home');
        }
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    window.addEventListener('popstate', checkHash);

    // Secret Administrative Keyboard Shortcut: Ctrl + Shift + A (or Cmd + Shift + A)
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminMode(true);
        window.location.hash = 'admin';
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('popstate', checkHash);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hiddenPages, isBlogHidden]);

  const handleSelectTab = (tab: 'home' | 'about' | 'work' | 'blog' | 'policies' | 'legal' | 'cms') => {
    if (tab === 'cms') {
      setIsAdminMode(true);
      window.location.hash = 'admin';
      return;
    }
    if (tab === 'legal' || tab === 'policies') {
      setActiveTab('policies');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab(tab);
    if (window.location.hash === '#policies' || window.location.hash === '#policy' || window.location.hash === '#legal') {
      history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPolicies = (policy: PolicyTabId = 'fairuse') => {
    setActivePolicyTab(policy);
    setActiveTab('policies');
    window.location.hash = 'policies';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If in admin mode, display the Protected CMS Studio
  if (isAdminMode) {
    return (
      <AuthProvider>
        <ProtectedAdminRoute
          onNavigateHome={() => {
            window.location.hash = '';
            setIsAdminMode(false);
          }}
        />
      </AuthProvider>
    );
  }

  const isNoScrollTab = activeTab === 'home' || activeTab === 'about' || activeTab === 'policies';

  return (
    <AuthProvider>
      <div
        id="app-root-wrapper"
        className={`w-full bg-radial from-[#F4F8FB] via-[#EAF2F9] to-[#E2EDF7] text-[#1E3A5F] flex flex-col justify-between relative selection:bg-[#38BDF8]/30 selection:text-[#1E3A5F] ${
          isNoScrollTab
            ? 'min-h-screen md:h-screen md:max-h-screen md:overflow-hidden overflow-x-hidden'
            : 'min-h-screen overflow-x-hidden'
        }`}
      >
        {/* Top Header Navigation (Policies intentionally excluded from header nav) */}
        <Header
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenHire={() => setIsHireOpen(true)}
        />

        {/* Tab View Content */}
        {activeTab === 'home' && !hiddenPages['homepage'] && (
          <main
            id="hero-main"
            className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 flex-1 min-h-0 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-6 lg:gap-8 relative z-10 overflow-visible"
          >
            {/* Left Side: Status Badge, Typewriter Heading, Bio, CTA, & Live Metrics */}
            <HeroLeft onOpenHire={() => setIsHireOpen(true)} />

            {/* Right Side: Concentric Orbiting Partner Store Badges + Center Portrait */}
            <div
              id="hero-right-stage"
              className="flex-1 flex items-center justify-center w-full h-[320px] sm:h-[360px] md:h-full min-h-0 relative overflow-visible"
            >
              <CirclesVisualization />
            </div>
          </main>
        )}

        {activeTab === 'about' && !hiddenPages['about'] && (
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
            <AboutPage
              onOpenHire={() => setIsHireOpen(true)}
              onGoToWork={() => handleSelectTab('work')}
            />
          </div>
        )}

        {activeTab === 'work' && !hiddenPages['work'] && (
          <WorkPage onOpenHire={() => setIsHireOpen(true)} />
        )}

        {activeTab === 'blog' && !isBlogHidden && (
          <BlogPage
            onOpenHire={() => setIsHireOpen(true)}
            onNavigateToWork={() => handleSelectTab('work')}
          />
        )}

        {activeTab === 'policies' && (
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
            <LegalPoliciesPage
              initialPolicy={activePolicyTab}
              onBackHome={() => handleSelectTab('home')}
            />
          </div>
        )}

        {/* Bottom Logo Marquee + 1-Second Flipping CONNECT Socials + Copyright & Policy Link */}
        <LogoTicker onOpenLegalPolicies={handleOpenPolicies} />

        {/* Interactive Modals */}
        <ContactModal isOpen={isHireOpen} onClose={() => setIsHireOpen(false)} />
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          onOpenHire={() => {
            setIsResumeOpen(false);
            setIsHireOpen(true);
          }}
        />
        <WorkModal
          isOpen={isWorkOpen}
          onClose={() => setIsWorkOpen(false)}
          onOpenHire={() => {
            setIsWorkOpen(false);
            setIsHireOpen(true);
          }}
        />
      </div>
    </AuthProvider>
  );
};

export default App;
