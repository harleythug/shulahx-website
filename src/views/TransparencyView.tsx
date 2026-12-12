import { ExternalLink } from 'lucide-react';
import { SITE_INFO, type SiteView } from '../siteConfig';

interface TransparencyViewProps {
  onNavigate: (view: SiteView) => void;
}

export function TransparencyView({ onNavigate }: TransparencyViewProps) {
  return (
    <article className="max-w-3xl mx-auto pt-8 sm:pt-12 space-y-10">
      <header className="space-y-4 pb-8 border-b border-zinc-200">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
          <span className="text-amber-800 font-semibold">الشفافية وبيان الهوية</span>
          <span aria-hidden="true">·</span>
          <span>آخر تحديث: {SITE_INFO.lastUpdated}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-zinc-950 leading-tight">
          الشفافية وبيان الهوية
        </h1>

        <p className="text-base text-zinc-600 leading-8">
          يقدّم هذا البيان إفصاحاً واضحاً ومباشراً حول هوية موقع «
          {SITE_INFO.brandName}»، صفته النظامية، نطاقه الجغرافي، استقلالية
          المشاريع المرتبطة به، وآلية الإعلان والتمويل.
        </p>
      </header>

      {/* Governance Switcher */}
      <nav
        aria-label="الوثائق التنظيمية"
        className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg w-fit"
      >
        <button
          type="button"
          onClick={() => onNavigate('transparency')}
          className="px-3 py-1.5 text-xs font-semibold bg-white text-zinc-950 rounded-md shadow-xs whitespace-nowrap shrink-0"
        >
          الشفافية وبيان الهوية
        </button>
        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          سياسة الخصوصية
        </button>
        <button
          type="button"
          onClick={() => onNavigate('terms')}
          className="px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          الشروط والأحكام
        </button>
      </nav>

      {/* Key Facts Summary List (Unboxed, Hairline Dividers) */}
      <dl className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
        <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-zinc-500">
            الاسم الظاهر والهوية
          </dt>
          <dd className="sm:col-span-8 text-sm font-medium text-zinc-950">
            {SITE_INFO.brandName} — موقع شخصي مستقل
          </dd>
        </div>

        <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-zinc-500">
            النطاق الرسمي
          </dt>
          <dd className="sm:col-span-8 text-sm font-mono text-zinc-950" dir="ltr">
            {SITE_INFO.url}
          </dd>
        </div>

        <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-zinc-500">
            الوضع النظامي والمهني
          </dt>
          <dd className="sm:col-span-8 text-sm text-zinc-900 leading-7">
            عمل حر مستقل بموجب <strong>وثيقة عمل حر</strong> في المملكة العربية
            السعودية، ولا يملك الموقع <strong>سجلاً تجارياً</strong> ولا يتبع
            لشركة أو مؤسسة تجارية.
          </dd>
        </div>

        <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-zinc-500">
            المقر الجغرافي
          </dt>
          <dd className="sm:col-span-8 text-sm text-zinc-900">
            {SITE_INFO.location}
          </dd>
        </div>

        <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-zinc-500">
            قنوات التواصل الرسمية
          </dt>
          <dd className="sm:col-span-8 text-sm text-zinc-900 space-y-1">
            <div>
              البريد الإلكتروني:{' '}
              <a
                href={`mailto:${SITE_INFO.email}`}
                dir="ltr"
                className="font-mono text-amber-800 hover:underline inline-block"
              >
                {SITE_INFO.email}
              </a>
            </div>
            <div>
              الهاتف وواتساب:{' '}
              <a
                href={`tel:${SITE_INFO.phoneTel}`}
                dir="ltr"
                className="font-mono tabular-nums text-amber-800 hover:underline inline-block"
              >
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </dd>
        </div>

        <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
          <dt className="sm:col-span-4 text-xs font-semibold text-zinc-500">
            فصل المشاريع المستقلة
          </dt>
          <dd className="sm:col-span-8 text-sm text-zinc-800 leading-7">
            يُعد مشروع{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-800 hover:underline"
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
            مشروعاً منفصلاً ومستقلاً في نطاقه وطبيعته، ولا يُعد جزءاً من الصفحات
            الشخصية في {SITE_INFO.domain}.
          </dd>
        </div>
      </dl>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-zinc-950">
          إفصاح الإعلانات والتمويل
        </h2>
        <p className="text-base text-zinc-700 leading-8">
          يعتمد موقع «{SITE_INFO.brandName}» على إعلانات برنامج Google AdSense
          بصفته مصدراً اختيارياً للمساعدة في تغطية تكاليف النطاق والاستضافة
          التقنية، ولا تؤثر الإعلانات المعروضة على المحتوى الشخصي أو استقلالية
          الرأي في الموقع.
        </p>
        <p className="text-sm text-zinc-600 leading-7">
          لضمان الشفافية الإعلانية الموثّقة، يوفّر الموقع ملفي التحقق القياسيين{' '}
          <span className="font-mono text-xs text-zinc-900" dir="ltr">
            /ads.txt
          </span>{' '}
          و{' '}
          <span className="font-mono text-xs text-zinc-900" dir="ltr">
            /app-ads.txt
          </span>{' '}
          على الجذر الرئيسي للنطاق.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-zinc-200">
        <h2 className="font-serif text-2xl font-bold text-zinc-950">
          الطبيعة غير التجارية للموقع
        </h2>
        <p className="text-base text-zinc-700 leading-8">
          لا يجمع «{SITE_INFO.brandName}» مدفوعات إلكترونية ولا يعرض منتجات
          للبيع المباشر داخل صفحاته. أي تواصل يتم عبر البريد الإلكتروني أو الهاتف
          أو واتساب هو تواصل شخصي ومباشر للاستفسارات أو المبادرات الفردية ضمن
          نطاق العمل الحر.
        </p>
      </section>
    </article>
  );
}
