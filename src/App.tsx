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

interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
}

const DEFAULT_DESCRIPTION =
  'شعلة المجهول — موقع شخصي عربي مستقل للتوثيق ومشاركة الدروس العملية والمبادرات الرقمية من الدمام، المملكة العربية السعودية، يعمل بوثيقة عمل حر وبشفافية كاملة.';
const DEFAULT_OG_IMAGE = 'https://shulahx.com/hero-lantern.jpg';

function resolveRouteMeta(route: ParsedRoute): RouteMeta {
  switch (route.view) {
    case 'home':
      return {
        title: `${SITE_INFO.brandName} — ${SITE_INFO.motto}`,
        description: DEFAULT_DESCRIPTION,
        canonicalPath: '/',
        ogType: 'website',
      };
    case 'story':
      return {
        title: `مسيرتي — ${SITE_INFO.brandName}`,
        description: `محطات الرحلة الشخصية في «${SITE_INFO.brandName}» (1 إلى ${STORY_STATIONS.length}): تجربة التعلّم، العمل الحر، وبناء المشاريع الرقمية المستقلة.`,
        canonicalPath: '/story',
        ogType: 'website',
      };
    case 'story-detail': {
      const station =
        STORY_STATIONS.find((s) => s.number === route.stationNumber) ??
        STORY_STATIONS[0];
      const stationDescription =
        station.summary.trim() ||
        station.takeaway.trim() ||
        station.paragraphs[0]?.slice(0, 155) ||
        DEFAULT_DESCRIPTION;
      return {
        title: `المحطة ${station.number}: ${station.title} — ${SITE_INFO.brandName}`,
        description: stationDescription,
        canonicalPath: `/story/${station.number}`,
        ogType: 'article',
      };
    }
    case 'lessons':
      return {
        title: `الدروس والمقالات — ${SITE_INFO.brandName}`,
        description:
          'مقالات عملية ودروس مستخلصة من التجربة في بناء المشاريع الرقمية، التخطيط، والبحر والسلامة.',
        canonicalPath: '/lessons',
        ogType: 'website',
      };
    case 'lesson-detail': {
      const article =
        LESSON_ARTICLES.find((a) => a.slug === route.lessonSlug) ??
        LESSON_ARTICLES[0];
      return {
        title: `${article.title} — ${SITE_INFO.brandName}`,
        description: article.summary.trim() || DEFAULT_DESCRIPTION,
        canonicalPath: `/lessons/${article.slug}`,
        ogType: 'article',
      };
    }
    case 'projects':
      return {
        title: `المشاريع — ${SITE_INFO.brandName}`,
        description:
          'المشاريع المستقلة والمبادرات الرقمية المرتبطة برحلة «شعلة المجهول» وتطوراتها على الويب وتطبيقات الجوال.',
        canonicalPath: '/projects',
        ogType: 'website',
      };
    case 'about':
      return {
        title: `من نحن — ${SITE_INFO.brandName}`,
        description:
          'تعرف على هوية موقع «شعلة المجهول» ورسالته ووضعه النظامي ضمن العمل الحر المستقل في المملكة العربية السعودية.',
        canonicalPath: '/about',
        ogType: 'website',
      };
    case 'privacy':
      return {
        title: `سياسة الخصوصية — ${SITE_INFO.brandName}`,
        description:
          'سياسة الخصوصية لموقع «شعلة المجهول» وتوضيح التعامل مع التصفح، المراسلات، ملفات تعريف الارتباط، والإعلانات.',
        canonicalPath: '/privacy',
        ogType: 'website',
      };
    case 'terms':
      return {
        title: `الشروط والأحكام — ${SITE_INFO.brandName}`,
        description:
          'الشروط والأحكام والضوابط العامة لاستخدام موقع «شعلة المجهول».',
        canonicalPath: '/terms',
        ogType: 'website',
      };
    case 'transparency':
      return {
        title: `الشفافية وبيان الهوية — ${SITE_INFO.brandName}`,
        description:
          'إفصاح صريح ومباشر حول هوية موقع «شعلة المجهول»، صفته النظامية، قنوات التواصل الرسمية، وإفصاح الإعلانات.',
        canonicalPath: '/transparency',
        ogType: 'website',
      };
    case 'contact':
      return {
        title: `اتصل بنا — ${SITE_INFO.brandName}`,
        description:
          'تواصل مباشرة مع «شعلة المجهول» للاستفسارات أو طلبات تصميم وتطوير المواقع والتطبيقات.',
        canonicalPath: '/contact',
        ogType: 'website',
      };
  }
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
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

    const meta = resolveRouteMeta(route);
    document.title = meta.title;

    const canonicalHref =
      meta.canonicalPath === '/'
        ? 'https://shulahx.com/'
        : `https://shulahx.com${meta.canonicalPath}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalHref;

    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:type', meta.ogType);
    setMetaTag('property', 'og:url', canonicalHref);
    setMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);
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
