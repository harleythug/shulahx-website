import { useState } from 'react';
import { Flame, Menu, X } from 'lucide-react';
import {
  HEADER_NAV_ITEMS,
  SITE_IMAGES,
  SITE_INFO,
  type RouteView,
} from '../siteConfig';

interface HeaderProps {
  activeView: RouteView;
  onNavigate: (path: string) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string>(SITE_IMAGES.logoPrimary);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  const handleLogoError = () => {
    if (logoSrc === SITE_IMAGES.logoPrimary) {
      setLogoSrc(SITE_IMAGES.logoFallback);
    } else {
      setLogoFailed(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#16181D]/95 backdrop-blur-xs border-b border-[rgba(218,165,58,0.25)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Logo + Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          {!logoFailed ? (
            <img
              src={logoSrc}
              alt="شعلة المجهول - المثابرة = النجاح"
              referrerPolicy="no-referrer"
              onError={handleLogoError}
              className="w-11 h-11 rounded-lg object-cover border border-[rgba(218,165,58,0.3)] bg-[#16181D] shrink-0"
            />
          ) : (
            <span className="w-11 h-11 rounded-lg border border-[rgba(218,165,58,0.35)] bg-[#22262F] flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-[#E5A93C]" />
            </span>
          )}
          <span className="flex flex-col items-center text-center leading-tight">
            <span className="text-xl font-bold tracking-tight text-[#E5A93C] group-hover:text-[#F3F4F6] transition-colors">
              {SITE_INFO.brandName}
            </span>
            <span className="text-xs font-medium text-[#B8BDC7] mt-0.5">
              {SITE_INFO.motto}
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
          aria-label="التنقل الرئيسي"
        >
          {HEADER_NAV_ITEMS.filter((item) => item.path !== '/story').map((item) => {
            const isActive = item.matchViews.includes(activeView);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#E5A93C] border-[#E5A93C] font-semibold'
                    : 'text-[#F3F4F6] border-transparent hover:text-[#E5A93C] hover:border-[rgba(218,165,58,0.4)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-[#16181D] bg-[#E5A93C] hover:bg-[#D4952A] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            اتصل بنا
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 -me-2 text-[#F3F4F6] hover:text-[#E5A93C] rounded-md"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-[rgba(218,165,58,0.2)] bg-[#1C1F26] px-5 py-4"
          aria-label="قائمة الجوال"
        >
          <ul className="space-y-1">
            {HEADER_NAV_ITEMS.filter((item) => item.path !== '/story').map((item) => {
              const isActive = item.matchViews.includes(activeView);
              return (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-[#22262F] text-[#E5A93C]'
                        : 'text-[#F3F4F6] hover:bg-[#22262F] hover:text-[#E5A93C]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/privacy"
                onClick={(e) => handleLinkClick(e, '/privacy')}
                className={`block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  activeView === 'privacy'
                    ? 'bg-[#22262F] text-[#E5A93C]'
                    : 'text-[#B8BDC7] hover:bg-[#22262F] hover:text-[#E5A93C]'
                }`}
              >
                سياسة الخصوصية
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className={`block px-3 py-2.5 text-sm font-semibold rounded-md transition-colors ${
                  activeView === 'contact'
                    ? 'bg-[#E5A93C] text-[#16181D]'
                    : 'text-[#E5A93C] hover:bg-[#22262F]'
                }`}
              >
                اتصل بنا
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
