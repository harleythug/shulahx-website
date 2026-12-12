import { ExternalLink } from 'lucide-react';
import { ALL_VIEWS, SITE_INFO, VIEW_META, type SiteView } from '../siteConfig';

interface FooterProps {
  onNavigate: (view: SiteView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-white mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Identity Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="font-serif text-2xl font-bold text-zinc-950">
              {SITE_INFO.brandName}
            </div>
            <p className="text-sm text-zinc-600 leading-7 max-w-md">
              موقع شخصي مستقل للتوثيق الرقمي واستعراض المبادرات الفردية، يُدار من
              الدمام في المملكة العربية السعودية ضمن إطار العمل الحر وبلا صفة
              تجارية أو سجل تجاري.
            </p>
            <div className="pt-1 text-xs text-zinc-500 flex flex-wrap items-center gap-2">
              <span>{SITE_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>وثيقة عمل حر</span>
              <span aria-hidden="true">·</span>
              <span>بدون سجل تجاري</span>
            </div>
          </div>

          {/* Complete 7-page Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold text-zinc-900">أقسام الموقع</h2>
            <ul className="space-y-2 text-sm text-zinc-600">
              {ALL_VIEWS.map((view) => (
                <li key={view}>
                  <a
                    href={`#${VIEW_META[view].hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(view);
                    }}
                    className="hover:text-amber-800 transition-colors"
                  >
                    {VIEW_META[view].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Transparent Contact & Separate Project */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold text-zinc-900">
              التواصل المباشر والروابط المستقلة
            </h2>
            <dl className="space-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-zinc-500">البريد الإلكتروني</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    dir="ltr"
                    className="font-mono text-zinc-800 hover:text-amber-800 transition-colors inline-block"
                  >
                    {SITE_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">الهاتف وواتساب</dt>
                <dd className="mt-0.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${SITE_INFO.phoneTel}`}
                    dir="ltr"
                    className="font-mono tabular-nums text-zinc-800 hover:text-amber-800 transition-colors"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                  <span className="text-zinc-300" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-amber-800 hover:underline"
                  >
                    مراسلة عبر واتساب
                  </a>
                </dd>
              </div>
              <div className="pt-1">
                <dt className="text-xs text-zinc-500">مشروع مستقل ومنفصل</dt>
                <dd className="mt-0.5">
                  <a
                    href={SITE_INFO.separateProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-800 hover:text-amber-800 transition-colors"
                  >
                    <span>
                      {SITE_INFO.separateProject.name} (
                      <span className="font-mono text-xs" dir="ltr">
                        {SITE_INFO.separateProject.domain}
                      </span>
                      )
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brandName} — جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-3 font-mono" dir="ltr">
            <span>{SITE_INFO.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
