import { ExternalLink } from 'lucide-react';
import {
  FOOTER_LEGAL_LINKS,
  HEADER_NAV_ITEMS,
  SITE_INFO,
} from '../siteConfig';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[rgba(218,165,58,0.25)] bg-[#16181D] mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Identity Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="text-2xl font-bold text-[#E5A93C]">
              {SITE_INFO.brandName}
            </div>
            <p className="text-sm text-[#B8BDC7] leading-8 max-w-md">
              موقع شخصي عربي مستقل للتوثيق، مشاركة الدروس العملية، واستعراض
              المبادرات الرقمية الفردية بروح هادئة تقوم على قاعدة «
              {SITE_INFO.motto}».
            </p>
            <div className="pt-1 text-xs text-[#B8BDC7] flex flex-wrap items-center gap-2">
              <span>{SITE_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>وثيقة عمل حر</span>
              <span aria-hidden="true">·</span>
              <span>بدون سجل تجاري</span>
            </div>
          </div>

          {/* Primary Sections */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-[#E5A93C]">أقسام الموقع</h2>
            <ul className="space-y-2.5 text-sm text-[#F3F4F6]">
              {HEADER_NAV_ITEMS.filter((i) => i.path !== '/about').map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="hover:text-[#E5A93C] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Trust Links */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-[#E5A93C]">
              الثقة والسياسات
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F3F4F6]">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="hover:text-[#E5A93C] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Separate Project */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold text-[#E5A93C]">
              التواصل المباشر
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#B8BDC7]">البريد الإلكتروني</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    dir="ltr"
                    className="font-mono text-[#F3F4F6] hover:text-[#E5A93C] transition-colors inline-block"
                  >
                    {SITE_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#B8BDC7]">الهاتف وواتساب</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`tel:${SITE_INFO.phoneTel}`}
                    dir="ltr"
                    className="font-mono tabular-nums text-[#F3F4F6] hover:text-[#E5A93C] transition-colors"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                  <span className="text-[#B8BDC7]/50" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#E5A93C] hover:underline"
                  >
                    واتساب
                  </a>
                </dd>
              </div>
              <div className="pt-1">
                <dt className="text-xs text-[#B8BDC7]">مشروع مستقل ومنفصل</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_INFO.separateProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F3F4F6] hover:text-[#E5A93C] transition-colors"
                  >
                    <span>
                      {SITE_INFO.separateProject.name} (
                      <span className="font-mono text-xs" dir="ltr">
                        {SITE_INFO.separateProject.domain}
                      </span>
                      )
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#B8BDC7]" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(218,165,58,0.18)] flex flex-wrap items-center justify-between gap-4 text-xs text-[#B8BDC7]">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brandName} — جميع الحقوق
            محفوظة.
          </p>
          <span className="font-mono" dir="ltr">
            {SITE_INFO.domain}
          </span>
        </div>
      </div>
    </footer>
  );
}
