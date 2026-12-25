import { useEffect, useState } from 'react';
import {
  parsePathname,
  SITE_INFO,
  type ParsedRoute,
} from './siteConfig';
import { LESSON_ARTICLES, STORY_STATIONS } from './data/content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { StoryStationDetailView, StoryView } from './views/StoryView';
import { LessonDetailView, LessonsView } from './views/LessonsView';
import { ProjectsView } from './views/ProjectsView';
import { AboutView } from './views/AboutView';
import { PrivacyView, TermsView } from './views/LegalViews';
import { TransparencyView } from './views/TransparencyView';
import { ContactView } from './views/ContactView';

function resolveDocumentTitle(route: ParsedRoute): string {
  switch (route.view) {
    case 'home':
      return SITE_INFO.brandName;
    case 'story':
      return `مسيرتي — ${SITE_INFO.brandName}`;
    case 'story-detail': {
      const station = STORY_STATIONS.find(
        (s) => s.number === route.stationNumber
      );
      return station
        ? `المحطة ${station.number}: ${station.title} — ${SITE_INFO.brandName}`
        : `مسيرتي — ${SITE_INFO.brandName}`;
    }
    case 'lessons':
      return `الدروس والمقالات — ${SITE_INFO.brandName}`;
    case 'lesson-detail': {
      const article = LESSON_ARTICLES.find((a) => a.slug === route.lessonSlug);
      return article
        ? `${article.title} — ${SITE_INFO.brandName}`
        : `الدروس والمقالات — ${SITE_INFO.brandName}`;
    }
    case 'projects':
      return `المشاريع — ${SITE_INFO.brandName}`;
    case 'about':
      return `من نحن — ${SITE_INFO.brandName}`;
    case 'privacy':
      return `سياسة الخصوصية — ${SITE_INFO.brandName}`;
    case 'terms':
      return `الشروط والأحكام — ${SITE_INFO.brandName}`;
    case 'transparency':
      return `الشفافية وبيان الهوية — ${SITE_INFO.brandName}`;
    case 'contact':
      return `اتصل بنا — ${SITE_INFO.brandName}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parsePathname(window.location.pathname, window.location.hash)
  );

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parsePathname(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = resolveDocumentTitle(route);

    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const canonicalHref =
      route.view === 'home' || normalizedPath === '/'
        ? 'https://shulahx.com/'
        : `https://shulahx.com${normalizedPath}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalHref;
  }, [route]);

  const handleNavigate = (path: string) => {
    const targetPath = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(parsePathname(targetPath, ''));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#16181D] to-[#1C1F26] text-[#F3F4F6]">
      <Header activeView={route.view} onNavigate={handleNavigate} />

      {/* Generous vertical spacing for clean reading & future AdSense breathing room */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 pb-16">
        {route.view === 'home' && <HomeView onNavigate={handleNavigate} />}
        {route.view === 'story' && <StoryView onNavigate={handleNavigate} />}
        {route.view === 'story-detail' && (
          <StoryStationDetailView
            stationNumber={route.stationNumber ?? 1}
            onNavigate={handleNavigate}
          />
        )}
        {route.view === 'lessons' && <LessonsView onNavigate={handleNavigate} />}
        {route.view === 'lesson-detail' && (
          <LessonDetailView
            slug={route.lessonSlug ?? LESSON_ARTICLES[0].slug}
            onNavigate={handleNavigate}
          />
        )}
        {route.view === 'projects' && (
          <ProjectsView onNavigate={handleNavigate} />
        )}
        {route.view === 'about' && <AboutView onNavigate={handleNavigate} />}
        {route.view === 'privacy' && <PrivacyView onNavigate={handleNavigate} />}
        {route.view === 'terms' && <TermsView onNavigate={handleNavigate} />}
        {route.view === 'transparency' && (
          <TransparencyView onNavigate={handleNavigate} />
        )}
        {route.view === 'contact' && <ContactView />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
