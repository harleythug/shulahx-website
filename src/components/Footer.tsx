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

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold text-[#E5A93C]">
              التواصل المباشر
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F3F4F6]">
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="hover:text-[#E5A93C] transition-colors"
                >
                  البريد الإلكتروني
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5A93C] transition-colors"
                >
                  واتساب
                </a>
              </li>
            </ul>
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
