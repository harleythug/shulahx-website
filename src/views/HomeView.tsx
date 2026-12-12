import { ArrowLeft, ExternalLink } from 'lucide-react';
import { SITE_IMAGES, SITE_INFO, VIEW_META, type SiteView } from '../siteConfig';
import { EditorialImage } from '../components/EditorialImage';

interface HomeViewProps {
  onNavigate: (view: SiteView) => void;
}

const DIRECTORY_ITEMS: Array<{ number: string; view: SiteView }> = [
  { number: '01.', view: 'about' },
  { number: '02.', view: 'projects' },
  { number: '03.', view: 'transparency' },
  { number: '04.', view: 'privacy' },
  { number: '05.', view: 'terms' },
  { number: '06.', view: 'contact' },
];

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="space-y-20">
      {/* Balanced 2-Column Editorial Hero Split */}
      <section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-medium text-zinc-500 flex flex-wrap items-center gap-2">
              <span className="text-amber-800 font-semibold">موقع شخصي مستقل</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono" dir="ltr">
                {SITE_INFO.domain}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-zinc-950 leading-[1.22] max-w-2xl">
              شعلة المجهول — مساحة شخصية هادئة للتوثيق والمبادرات الرقمية المستقلة
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-8 max-w-xl">
              مرحبًا بك في الموقع الرسمي لـ «{SITE_INFO.brandName}». أُنشئت هذه
              الصفحة لتكون مرجعاً شخصياً واضحاً يجمع المبادرات الفردية والأفكار
              التقنية والتوثيقية، مع التزام تام بالشفافية والبساطة وفصل الهوية
              الشخصية عن أي نشاط تجاري.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-amber-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>استكشف المبادرات والمشاريع</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-sm font-medium text-zinc-700 hover:text-amber-800 underline underline-offset-8 decoration-zinc-300 hover:decoration-amber-700 transition-colors whitespace-nowrap shrink-0"
              >
                اقرأ المزيد عن الموقع
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
              <EditorialImage
                src={SITE_IMAGES.heroFlame}
                alt="شعلة هادئة داخل مصباح حجري داكن تعبّر عن هوية شعلة المجهول"
                fallbackTitle={SITE_INFO.brandName}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Clarity Strip directly below Hero Split */}
        <dl className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <dt className="text-xs text-zinc-500">الهوية والصفة</dt>
            <dd className="mt-1.5 text-sm font-semibold text-zinc-900">
              موقع شخصي باسم {SITE_INFO.brandName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">الإطار النظامي</dt>
            <dd className="mt-1.5 text-sm font-semibold text-zinc-900">
              عمل حر (وثيقة عمل حر) · دون سجل تجاري
            </dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">الموقع الجغرافي</dt>
            <dd className="mt-1.5 text-sm font-semibold text-zinc-900">
              {SITE_INFO.location}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">طبيعة النشاط</dt>
            <dd className="mt-1.5 text-sm font-semibold text-zinc-900">
              توثيق ومبادرات فردية غير تجارية
            </dd>
          </div>
        </dl>
      </section>

      {/* Featured Separate Project Section */}
      <section className="pt-12 border-t border-zinc-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-video rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
              <EditorialImage
                src={SITE_IMAGES.mihdaqCoast}
                alt="أفق ساحل الخليج العربي الهادئ في الدمام وقت الشروق"
                fallbackTitle={SITE_INFO.separateProject.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-medium text-zinc-500 flex flex-wrap items-center gap-2">
              <span className="text-amber-800 font-semibold">مشروع مستقل ومنفصل</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-zinc-950 leading-snug">
              {SITE_INFO.separateProject.name} ({SITE_INFO.separateProject.domain})
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 leading-8">
              يُشار هنا بكل وضوح إلى مشروع «{SITE_INFO.separateProject.name} (
              <span className="font-mono text-xs text-zinc-900" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              )» بوصفه مشروعاً مستقلاً ومنفصلاً بالكامل عن هذا الموقع الشخصي، له
              نطاقه الفرعي الخاص وتجربته المستقلة. يقتصر دور «{SITE_INFO.brandName}
              » على التعريف به ضمن سجل المبادرات الشخصية وإتاحة رابط الانتقال
              المباشر إليه.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={SITE_INFO.separateProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-zinc-900 bg-white hover:bg-zinc-100 border border-zinc-300 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>زيارة {SITE_INFO.separateProject.domain}</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-xs font-medium text-zinc-600 hover:text-amber-800 transition-colors whitespace-nowrap"
              >
                عرض كامل المبادرات والمشاريع
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Index of All Site Sections */}
      <section className="pt-12 border-t border-zinc-200">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-bold text-zinc-950">
            دليل صفحات {SITE_INFO.brandName}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 leading-7">
            بنية واضحة ومباشرة تتيح لك الوصول إلى كل ما يتعلق بهوية الموقع
            ومبادراته وسياسات الخصوصية والشفافية وقنوات التواصل.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-zinc-200 md:divide-y-0">
          {DIRECTORY_ITEMS.map(({ number, view }) => (
            <button
              key={view}
              type="button"
              onClick={() => onNavigate(view)}
              className="group py-6 md:border-b md:border-zinc-200 flex items-start justify-between gap-4 text-start transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-amber-800 tabular-nums">
                    {number}
                  </span>
                  <h3 className="text-base font-semibold text-zinc-900 group-hover:text-amber-800 transition-colors">
                    {VIEW_META[view].label}
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 leading-7 ps-7">
                  {VIEW_META[view].shortDescription}
                </p>
              </div>
              <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-amber-800 group-hover:-translate-x-0.5 transition-all shrink-0 mt-1" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
