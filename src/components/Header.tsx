import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  ALL_VIEWS,
  PRIMARY_NAV_VIEWS,
  SITE_INFO,
  VIEW_META,
  type SiteView,
} from '../siteConfig';

interface HeaderProps {
  activeView: SiteView;
  onNavigate: (view: SiteView) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: SiteView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-zinc-50/95 backdrop-blur-xs border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-serif text-2xl font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 hover:text-amber-800 transition-colors"
        >
          {SITE_INFO.brandName}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-600"
          aria-label="التنقل الرئيسي"
        >
          {PRIMARY_NAV_VIEWS.map((view) => {
            const isActive =
              activeView === view ||
              (view === 'privacy' && activeView === 'terms');
            return (
              <a
                key={view}
                href={`#${VIEW_META[view].hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(view);
                }}
                aria-current={activeView === view ? 'page' : undefined}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-zinc-950 border-amber-700'
                    : 'border-transparent hover:text-zinc-950 hover:border-zinc-300'
                }`}
              >
                {VIEW_META[view].label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-amber-800 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {VIEW_META.contact.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 -me-2 text-zinc-700 hover:text-zinc-950 rounded-md"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer listing all 7 required views */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-zinc-200 bg-white px-5 py-4"
          aria-label="قائمة الجوال"
        >
          <ul className="space-y-1">
            {ALL_VIEWS.map((view) => (
              <li key={view}>
                <a
                  href={`#${VIEW_META[view].hash}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(view);
                  }}
                  aria-current={activeView === view ? 'page' : undefined}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                    activeView === view
                      ? 'bg-zinc-100 text-amber-800'
                      : 'text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950'
                  }`}
                >
                  {VIEW_META[view].label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
