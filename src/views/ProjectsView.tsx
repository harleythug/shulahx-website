import { ExternalLink } from 'lucide-react';
import { SITE_IMAGES, SITE_INFO, type SiteView } from '../siteConfig';
import { EditorialImage } from '../components/EditorialImage';

interface ProjectsViewProps {
  onNavigate: (view: SiteView) => void;
}

const PERSONAL_INITIATIVES = [
  {
    index: '01.',
    title: 'مساحة التوثيق والمذكرات الرقمية',
    scope: 'مبادرة تحريرية شخصية · قيد التطوير المستمر',
    description:
      'تدوين ملاحظات مختصرة حول بناء الصفحات الهادئة، تنظيم الأفكار التقنية، وتجارب الويب الساكن عالي الأداء باللغة العربية.',
  },
  {
    index: '02.',
    title: 'تجارب الواجهات العربية السريعة',
    scope: 'مبادرة تصميم وتقنية · عمل حر فردي',
    description:
      'استكشاف أساليب الطباعة العربية الرقمية، وتحسين تجربة القراءة من اليمين إلى اليسار (RTL)، وتقليل الاعتماد على التعقيد غير اللازم.',
  },
  {
    index: '03.',
    title: 'مشاركات مجتمعية محلية في المنطقة الشرقية',
    scope: 'مبادرة معرفية · الدمام، المملكة العربية السعودية',
    description:
      'تبادل الخبرات الفردية في مجالات العمل الحر وبناء الحضور الرقمي المستقل مع المهتمين والهواة عبر القنوات المباشرة.',
  },
];

export function ProjectsView({ onNavigate }: ProjectsViewProps) {
  return (
    <div className="max-w-4xl mx-auto pt-8 sm:pt-12 space-y-16">
      <header className="space-y-4 pb-8 border-b border-zinc-200">
        <div className="text-xs font-medium text-amber-800">المبادرات والمشاريع</div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-zinc-950 leading-tight">
          المبادرات الفردية والمشاريع المستقلة
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 leading-8 max-w-2xl">
          يعرض هذا القسم لمحة شفافة عن المسارات الشخصية التي يعمل عليها موقع «
          {SITE_INFO.brandName}»، مع فصل واضح بين هذه الصفحة التعريفية وبين أي
          مشروع مستقل يعمل على نطاق فرعي خاص به.
        </p>
      </header>

      {/* Separate Project Spotlight: mihdaq.shulahx.com */}
      <section className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-zinc-900 min-h-[220px]">
            <EditorialImage
              src={SITE_IMAGES.mihdaqCoast}
              alt="مشهد هادئ لساحل الخليج العربي يمثّل مشروع مِحداق (mihdaq.shulahx.com) المستقل"
              fallbackTitle={SITE_INFO.separateProject.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="text-xs font-medium text-zinc-500 flex flex-wrap items-center gap-2">
                <span className="text-amber-800 font-semibold">مشروع مستقل ومنفصل</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono" dir="ltr">
                  {SITE_INFO.separateProject.domain}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-950">
                {SITE_INFO.separateProject.name} ({SITE_INFO.separateProject.domain})
              </h2>

              <p className="text-sm sm:text-base text-zinc-600 leading-7">
                «{SITE_INFO.separateProject.name} (
                <span className="font-mono text-xs text-zinc-900" dir="ltr">
                  {SITE_INFO.separateProject.domain}
                </span>
                )» هو مشروع مستقل قائم بذاته على النطاق الفرعي{' '}
                <span className="font-mono text-xs text-zinc-900" dir="ltr">
                  {SITE_INFO.separateProject.url}
                </span>
                . يعمل المشروع بصورة منفصلة تماماً عن صفحات هذا الموقع الشخصي، وله
                مساره الخاص وتفاصيله المستقلة.
              </p>

              <p className="text-xs text-zinc-500 leading-6">
                ملاحظة شفافية: إدراج الرابط هنا يأتي بغرض التعريف فقط، ولا يعني
                اندماج وظائف المشروع داخل الموقع الشخصي {SITE_INFO.domain}.
              </p>
            </div>

            <div>
              <a
                href={SITE_INFO.separateProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-amber-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>الانتقال إلى {SITE_INFO.separateProject.domain}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Initiatives List */}
      <section className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-950">
            مبادرات شخصية ضمن {SITE_INFO.brandName}
          </h2>
          <p className="mt-2 text-sm text-zinc-600 leading-7">
            أعمال ومجالات اهتمام فردية ذات طابع معرفي وتوثيقي، لا تتضمن خدمات
            تجارية أو بيعاً إلكترونياً.
          </p>
        </div>

        <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
          {PERSONAL_INITIATIVES.map((item) => (
            <div key={item.index} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 space-y-1">
                <div className="font-mono text-xs text-amber-800 tabular-nums">
                  {item.index}
                </div>
                <h3 className="text-base font-semibold text-zinc-950">
                  {item.title}
                </h3>
                <div className="text-xs text-zinc-500">{item.scope}</div>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm sm:text-base text-zinc-600 leading-8">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <p className="text-sm text-zinc-600">
          للاستفسار حول أي مبادرة أو للتعاون في إطار العمل الحر، يسعدنا تواصلك.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-4 py-2.5 text-xs font-semibold text-zinc-900 bg-white hover:bg-zinc-100 border border-zinc-300 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          تواصل مع {SITE_INFO.brandName}
        </button>
      </div>
    </div>
  );
}
