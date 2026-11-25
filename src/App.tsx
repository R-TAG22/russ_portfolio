import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroLeft } from './components/HeroLeft';
import { CirclesVisualization } from './components/CirclesVisualization';
import { LogoTicker } from './components/LogoTicker';
import { ResumeModal } from './components/ResumeModal';
import { WorkModal } from './components/WorkModal';
import { AboutPage } from './components/AboutPage';
import { WorkPage, WORK_PROJECTS, WorkProject, WorkImageItem } from './components/WorkPage';
import { WorkProjectDetailPage, HirePrefillContext } from './components/WorkProjectDetailPage';
import { HireMePage } from './components/HireMePage';
import { BlogPage } from './components/BlogPage';
import { LegalPoliciesPage, PolicyTabId } from './components/LegalPoliciesPage';
import { AuthProvider } from './cms/auth/AuthContext';
import { ProtectedAdminRoute } from './cms/auth/ProtectedAdminRoute';
import { contentService } from './cms/services/ContentServiceFactory';

type ActiveTab = 'home' | 'about' | 'work' | 'work-detail' | 'blog' | 'hire' | 'policies' | 'cms';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activePolicyTab, setActivePolicyTab] = useState<PolicyTabId>('fairuse');
  const [workProjectsCatalog, setWorkProjectsCatalog] = useState<WorkProject[]>(WORK_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [hireContext, setHireContext] = useState<HirePrefillContext | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [hiddenPages, setHiddenPages] = useState<Record<string, boolean>>({});
  const [isBlogHidden, setIsBlogHidden] = useState(false);

  const loadVisibilityAndWork = useCallback(async () => {
    try {
      const [globals, pages, workPage] = await Promise.all([
        contentService.getGlobals(),
        contentService.listPages(),
        contentService.getPageBySlug('work'),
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

      // Sync CMS published work projects if present so #work/<id> deep links always resolve
      if (workPage && workPage.sections) {
        for (const row of workPage.sections) {
          for (const col of row.columns) {
            for (const el of col.elements) {
              if (el.type === 'workShowcase' && (el.content?.data as any)?.projects?.length > 0) {
                const mapped: WorkProject[] = (el.content.data as any).projects.map((p: any) => {
                  const rawGallery = p.galleryImages || p.gallery || [];
                  const formattedGallery: WorkImageItem[] =
                    rawGallery.length > 0
                      ? rawGallery.map((g: any) => ({
                          url: g.url,
                          caption: g.caption || `${p.title} Proof of Work`,
                          tag: g.altText || g.tag || 'Proof Verification',
                        }))
                      : [
                          {
                            url: p.imageUrl,
                            caption: `${p.title} Primary Architecture Overview`,
                            tag: 'Storefront Overview',
                          },
                        ];

                  return {
                    id: p.id || `proj_${Math.random()}`,
                    title: p.title || 'Untitled Project',
                    subtitle: p.subtitle || p.client || '',
                    domainUrl:
                      p.domainUrl ||
                      (p.url ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'mystore.com'),
                    url: p.url || '',
                    category: (p.category?.toLowerCase() || 'all') as WorkProject['category'],
                    previewBadge: p.previewBadge || p.category || 'CASE STUDY',
                    metrics: p.metrics || '+150% Velocity',
                    vitalsScore: p.vitalsScore || '99/100 Core Vitals',
                    description: p.description || '',
                    highlights: p.highlights || [],
                    tags: p.tags || ['Shopify Plus'],
                    imageUrl:
                      p.imageUrl ||
                      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85',
                    gallery: formattedGallery,
                  };
                });
                setWorkProjectsCatalog(mapped);
                break;
              }
            }
          }
        }
      }

      // Ensure activeTab is not a hidden tab
      setActiveTab((current) => {
        if (current === 'policies' || current === 'cms' || current === 'hire') return current;

        const isCurrentHidden =
          (current === 'home' && map['homepage']) ||
          (current === 'about' && map['about']) ||
          ((current === 'work' || current === 'work-detail') && map['work']) ||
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
    loadVisibilityAndWork();
    window.addEventListener('content_service_globals_updated', loadVisibilityAndWork);
    window.addEventListener('content_service_pages_updated', loadVisibilityAndWork);
    return () => {
      window.removeEventListener('content_service_globals_updated', loadVisibilityAndWork);
      window.removeEventListener('content_service_pages_updated', loadVisibilityAndWork);
    };
  }, [loadVisibilityAndWork]);

  // Check URL hash for admin mode (#admin or #cms), policies, hire, work detail, or section deep links
  useEffect(() => {
    const checkHash = () => {
      const rawHash = window.location.hash;
      const hash = rawHash.toLowerCase();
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
        } else if (hash === '#hire' || hash === '#contact') {
          setActiveTab('hire');
        } else if (hash.startsWith('#work/') && !hiddenPages['work']) {
          const slugId = decodeURIComponent(rawHash.slice(6)).trim();
          if (slugId) {
            setSelectedProjectId(slugId);
            setActiveTab('work-detail');
          } else {
            setActiveTab('work');
          }
        } else if (hash.startsWith('#blog') && !isBlogHidden) {
          setActiveTab('blog');
        } else if (hash === '#about' && !hiddenPages['about']) {
          setActiveTab('about');
        } else if (hash === '#work' && !hiddenPages['work']) {
          setActiveTab('work');
        } else if ((hash === '#home' || hash === '') && !hiddenPages['homepage']) {
          if (hash === '#home') {
            setActiveTab('home');
          }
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

  const handleSelectTab = (
    tab: 'home' | 'about' | 'work' | 'blog' | 'hire' | 'policies' | 'legal' | 'cms'
  ) => {
    if (tab === 'cms') {
      setIsAdminMode(true);
      window.location.hash = 'admin';
      return;
    }
    if (tab === 'legal' || tab === 'policies') {
      setActiveTab('policies');
      window.location.hash = 'policies';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'hire') {
      setActiveTab('hire');
      window.location.hash = 'hire';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab(tab);
    if (tab === 'home') {
      if (window.location.hash) {
        history.pushState(null, '', window.location.pathname);
      }
    } else {
      window.location.hash = tab;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHire = (context?: HirePrefillContext) => {
    if (context && (context.projectTitle || context.service || context.note)) {
      setHireContext(context);
    } else {
      setHireContext(null);
    }
    setActiveTab('hire');
    window.location.hash = 'hire';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: WorkProject, allProjects?: WorkProject[]) => {
    if (allProjects && allProjects.length > 0) {
      setWorkProjectsCatalog(allProjects);
    }
    setSelectedProjectId(project.id);
    setActiveTab('work-detail');
    window.location.hash = `work/${encodeURIComponent(project.id)}`;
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

  const activeProject =
    workProjectsCatalog.find((p) => p.id === selectedProjectId) ||
    WORK_PROJECTS.find((p) => p.id === selectedProjectId) ||
    workProjectsCatalog[0] ||
    WORK_PROJECTS[0];

  const isDesktopLockedViewportTab =
    activeTab === 'home' || activeTab === 'about' || activeTab === 'policies';

  return (
    <AuthProvider>
      <div
        id="app-root-wrapper"
        className={`w-full bg-radial from-[#F4F8FB] via-[#EAF2F9] to-[#E2EDF7] text-[#1E3A5F] flex flex-col justify-between relative selection:bg-[#38BDF8]/30 selection:text-[#1E3A5F] overflow-x-hidden ${
          isDesktopLockedViewportTab
            ? 'min-h-screen lg:h-screen lg:max-h-screen lg:overflow-hidden'
            : 'min-h-screen'
        }`}
      >
        {/* Top Header Navigation (Policies intentionally excluded from header nav) */}
        <Header
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenHire={() => handleOpenHire()}
        />

        {/* Tab View Content */}
        {activeTab === 'home' && !hiddenPages['homepage'] && (
          <main
            id="hero-main"
            className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-2 sm:py-4 lg:py-0 flex-1 min-h-0 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8 relative z-10 overflow-visible"
          >
            {/* Left Side: Status Badge, Typewriter Heading, Bio, CTA, & Live Metrics */}
            <HeroLeft onOpenHire={() => handleOpenHire()} />

            {/* Right Side: Concentric Orbiting Partner Store Badges + Center Portrait */}
            <div
              id="hero-right-stage"
              className="flex-none lg:flex-1 flex items-center justify-center w-full h-[310px] sm:h-[400px] md:h-[460px] lg:h-full min-h-0 relative overflow-visible"
            >
              <CirclesVisualization />
            </div>
          </main>
        )}

        {activeTab === 'about' && !hiddenPages['about'] && (
          <div className="flex-1 min-h-0 lg:overflow-y-auto flex flex-col">
            <AboutPage
              onOpenHire={() => handleOpenHire()}
              onGoToWork={() => handleSelectTab('work')}
            />
          </div>
        )}

        {activeTab === 'work' && !hiddenPages['work'] && (
          <WorkPage
            onOpenHire={() => handleOpenHire()}
            onSelectProject={handleSelectProject}
          />
        )}

        {activeTab === 'work-detail' && !hiddenPages['work'] && activeProject && (
          <WorkProjectDetailPage
            project={activeProject}
            allProjects={workProjectsCatalog}
            onBackToWork={() => handleSelectTab('work')}
            onSelectProject={(proj) => handleSelectProject(proj, workProjectsCatalog)}
            onOpenHire={(ctx) => handleOpenHire(ctx)}
            onOpenPolicies={handleOpenPolicies}
          />
        )}

        {activeTab === 'blog' && !isBlogHidden && (
          <BlogPage
            onOpenHire={() => handleOpenHire()}
            onNavigateToWork={() => handleSelectTab('work')}
          />
        )}

        {activeTab === 'hire' && (
          <HireMePage
            initialContext={hireContext}
            onClearContext={() => setHireContext(null)}
            onBackHome={() => handleSelectTab('home')}
            onGoToWork={() => handleSelectTab('work')}
            onOpenPolicies={handleOpenPolicies}
          />
        )}

        {activeTab === 'policies' && (
          <div className="flex-1 min-h-0 lg:overflow-y-auto flex flex-col">
            <LegalPoliciesPage
              initialPolicy={activePolicyTab}
              onBackHome={() => handleSelectTab('home')}
            />
          </div>
        )}

        {/* Bottom Logo Marquee + 1-Second Flipping CONNECT Socials + Copyright & Policy Link */}
        <LogoTicker onOpenLegalPolicies={handleOpenPolicies} />

        {/* Secondary Interactive Modals */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          onOpenHire={() => {
            setIsResumeOpen(false);
            handleOpenHire();
          }}
        />
        <WorkModal
          isOpen={isWorkOpen}
          onClose={() => setIsWorkOpen(false)}
          onOpenHire={() => {
            setIsWorkOpen(false);
            handleOpenHire();
          }}
        />
      </div>
    </AuthProvider>
  );
};

export default App;
