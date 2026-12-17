import { ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../siteConfig';

interface TransparencyViewProps {
  onNavigate: (path: string) => void;
}

export function TransparencyView({ onNavigate }: TransparencyViewProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="max-w-3xl mx-auto pt-10 sm:pt-14 space-y-10">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8BDC7]">
          <span className="text-[#E5A93C] font-semibold">
            الشفافية وبيان الهوية
          </span>
          <span aria-hidden="true">·</span>
          <span>آخر تحديث: {SITE_INFO.lastUpdated}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          الشفافية وبيان الهوية
        </h1>

        <p className="text-base text-[#B8BDC7] leading-8">
          إفصاح صريح ومباشر حول هوية موقع «{SITE_INFO.brandName}»، صفته النظامية،
          الموقع الجغرافي، استقلالية المشاريع، والإعلانات.
        </p>
      </header>

      <nav
        aria-label="صفحات السياسات والشفافية"
        className="flex flex-wrap items-center gap-1.5 p-1 bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-lg w-fit"
      >
        <a
          href="/privacy"
          onClick={(e) => handleLink(e, '/privacy')}
          className="px-3.5 py-1.5 text-xs font-medium text-[#B8BDC7] hover:text-[#F3F4F6] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          سياسة الخصوصية
        </a>
        <a
          href="/terms"
          onClick={(e) => handleLink(e, '/terms')}
          className="px-3.5 py-1.5 text-xs font-medium text-[#B8BDC7] hover:text-[#F3F4F6] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          الشروط والأحكام
        </a>
        <a
          href="/transparency"
          onClick={(e) => handleLink(e, '/transparency')}
          className="px-3.5 py-1.5 text-xs font-bold bg-[#E5A93C] text-[#16181D] rounded-md whitespace-nowrap shrink-0"
        >
          الشفافية وبيان الهوية
        </a>
      </nav>

      <dl className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl divide-y divide-[rgba(218,165,58,0.18)] px-6">
        <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-[#E5A93C]">
            الاسم الظاهر والهوية
          </dt>
          <dd className="sm:col-span-8 text-sm font-medium text-[#F3F4F6]">
            {SITE_INFO.brandName} — موقع شخصي مستقل
          </dd>
        </div>

        <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-[#E5A93C]">
            النطاق الرسمي
          </dt>
          <dd className="sm:col-span-8 text-sm font-mono text-[#F3F4F6]" dir="ltr">
            {SITE_INFO.url}
          </dd>
        </div>

        <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-[#E5A93C]">
            الوضع النظامي والمهني
          </dt>
          <dd className="sm:col-span-8 text-sm text-[#F3F4F6] leading-7">
            عمل حر مستقل بموجب <strong>وثيقة عمل حر</strong> في المملكة العربية
            السعودية، ولا يملك الموقع <strong>سجلاً تجارياً</strong> ولا يتبع
            لشركة أو مؤسسة تجارية.
          </dd>
        </div>

        <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-[#E5A93C]">
            الموقع الجغرافي
          </dt>
          <dd className="sm:col-span-8 text-sm text-[#F3F4F6]">
            {SITE_INFO.location}
          </dd>
        </div>

        <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-[#E5A93C]">
            قنوات التواصل الرسمية
          </dt>
          <dd className="sm:col-span-8 text-sm text-[#F3F4F6] space-y-1.5">
            <div>
              البريد الإلكتروني:{' '}
              <a
                href={`mailto:${SITE_INFO.email}`}
                dir="ltr"
                className="font-mono text-[#E5A93C] hover:underline inline-block"
              >
                {SITE_INFO.email}
              </a>
            </div>
            <div>
              الهاتف وواتساب:{' '}
              <a
                href={`tel:${SITE_INFO.phoneTel}`}
                dir="ltr"
                className="font-mono tabular-nums text-[#E5A93C] hover:underline inline-block"
              >
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </dd>
        </div>

        <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-[#E5A93C]">
            فصل المشاريع المستقلة
          </dt>
          <dd className="sm:col-span-8 text-sm text-[#F3F4F6] leading-7">
            مشروع{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E5A93C] hover:underline"
            >
              <span>
                {SITE_INFO.separateProject.name} (
                <span className="font-mono text-xs" dir="ltr">
                  {SITE_INFO.separateProject.domain}
                </span>
                )
              </span>
              <ExternalLink className="w-3 h-3" />
            </a>{' '}
            هو مشروع مستقل ومنفصل في نطاقه الفرعي، ولا يُعد جزءاً من الصفحات
            الشخصية في {SITE_INFO.domain}.
          </dd>
        </div>
      </dl>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
          إفصاح الإعلانات
        </h2>
        <p className="text-base text-[#F3F4F6] leading-9">
          يستخدم الموقع برنامج Google AdSense للمساهمة في تغطية التكاليف التقنية
          للنطاق والاستضافة، مع نشر ملفات التحقق القياسية{' '}
          <span className="font-mono text-xs text-[#E5A93C]" dir="ltr">
            /ads.txt
          </span>{' '}
          و{' '}
          <span className="font-mono text-xs text-[#E5A93C]" dir="ltr">
            /app-ads.txt
          </span>{' '}
          بكل وضوح.
        </p>
      </section>
    </article>
  );
}
