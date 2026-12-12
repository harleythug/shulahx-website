import { useEffect, useState } from 'react';
import { ALL_VIEWS, SITE_INFO, VIEW_META, type SiteView } from './siteConfig';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ProjectsView } from './views/ProjectsView';
import { TransparencyView } from './views/TransparencyView';
import { PrivacyView, TermsView } from './views/LegalViews';
import { ContactView } from './views/ContactView';

function parseHashToView(hash: string): SiteView {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const matched = ALL_VIEWS.find((v) => VIEW_META[v].hash === cleaned);
  return matched ?? 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<SiteView>(() =>
    parseHashToView(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(parseHashToView(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title =
      activeView === 'home'
        ? SITE_INFO.brandName
        : `${VIEW_META[activeView].label} — ${SITE_INFO.brandName}`;
  }, [activeView]);

  const handleNavigate = (view: SiteView) => {
    setActiveView(view);
    const targetHash = `#${VIEW_META[view].hash}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900">
      <Header activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 pb-8">
        {activeView === 'home' && <HomeView onNavigate={handleNavigate} />}
        {activeView === 'about' && <AboutView onNavigate={handleNavigate} />}
        {activeView === 'projects' && <ProjectsView onNavigate={handleNavigate} />}
        {activeView === 'transparency' && (
          <TransparencyView onNavigate={handleNavigate} />
        )}
        {activeView === 'privacy' && <PrivacyView onNavigate={handleNavigate} />}
        {activeView === 'terms' && <TermsView onNavigate={handleNavigate} />}
        {activeView === 'contact' && <ContactView />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
