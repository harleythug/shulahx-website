import { ArrowLeft, BookOpen, Compass, ExternalLink, Globe, Layers } from 'lucide-react';
import { SITE_IMAGES, SITE_INFO } from '../siteConfig';
import {
  getCompletedPlatformCounts,
  LESSON_ARTICLES,
  PROJECTS,
  STORY_STATIONS,
} from '../data/content';
import { EditorialImage } from '../components/EditorialImage';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const featuredLessons = LESSON_ARTICLES.filter((a) => a.featured);
  const completedPlatformCounts = getCompletedPlatformCounts(PROJECTS);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="space-y-24">
      {/* Calm Reflective Hero Section */}
      <section className="pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#E5A93C] leading-[1.28] max-w-2xl">
              {SITE_INFO.brandName}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#F3F4F6]/90 leading-9 max-w-xl">
              لا يُضاء الطريق بأكمله في لحظة واحدة؛ لكن شعلة صغيرة من المثابرة
              اليومية تكفي لفتح الأبواب نحو ما يبدو مجهولاً. هنا أشارك رحلتي
              الشخصية، خلاصة الدروس العملية، ومشاريعي المستقلة بوضوح وهدوء.
            </p>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src={SITE_IMAGES.heroFlame}
              alt="شعلة هادئة تعبّر عن هوية شعلة المجهول"
              fallbackTitle={SITE_INFO.brandName}
              className="w-full h-full min-h-[280px] sm:min-h-[340px] object-cover object-right"
            />
          </div>
        </div>
      </section>

      {/* Primary Navigation Cards: Story, Lessons, Projects */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
            ثلاث مساحات متكاملة تقودك في رحلة «{SITE_INFO.brandName}»
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Story */}
          <a
            href="/story"
            onClick={(e) => handleLink(e, '/story')}
            className="group bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 min-w-0">
                  <Compass className="w-5 h-5 text-[#E5A93C] shrink-0" />
                  <h3 className="text-xl font-bold text-[#E5A93C] group-hover:text-[#F3F4F6] transition-colors">
                    مسيرتي
                  </h3>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#E5A93C] shrink-0">
                  {STORY_STATIONS.length} محطات
                </span>
              </div>
              <p className="text-sm text-[#F3F4F6]/90 leading-8">
                تسع محطات متسلسلة من البداية والبحث عن الطريق، مروراً بمدرسة
                البحر والعمل الحر، وصولاً إلى بناء المشاريع الرقمية المستقلة.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5A93C]">
              <span>استعراض المحطات التسع</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            </div>
          </a>

          {/* Card 2: Lessons */}
          <a
            href="/lessons"
            onClick={(e) => handleLink(e, '/lessons')}
            className="group bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-5 h-5 text-[#E5A93C] shrink-0" />
                  <h3 className="text-xl font-bold text-[#E5A93C] group-hover:text-[#F3F4F6] transition-colors">
                    الدروس والمقالات
                  </h3>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#E5A93C] shrink-0">
                  {LESSON_ARTICLES.length} مقالات
                </span>
              </div>
              <p className="text-sm text-[#F3F4F6]/90 leading-8">
                مقالات مستقلة وتوجيهات عملية في بناء أول مشروع بدون خبرة
                برمجية، وقواعد التجهيز والاحتياط قبل أي رحلة صيد بحري.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5A93C]">
              <span>تصفح الدروس والمقالات</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            </div>
          </a>

          {/* Card 3: Projects */}
          <a
            href="/projects"
            onClick={(e) => handleLink(e, '/projects')}
            className="group bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 min-w-0">
                  <Layers className="w-5 h-5 text-[#E5A93C] shrink-0" />
                  <h3 className="text-xl font-bold text-[#E5A93C] group-hover:text-[#F3F4F6] transition-colors">
                    المشاريع
                  </h3>
                </div>

                <div
                  className="inline-flex items-center gap-3 text-xs font-mono tabular-nums text-[#E5A93C] shrink-0"
                  aria-label={`ويب ${completedPlatformCounts.web}، أندرويد ${completedPlatformCounts.android}، أبل ${completedPlatformCounts.apple}`}
                >
                  <span
                    className="inline-flex items-center gap-1"
                    title={`ويب: ${completedPlatformCounts.web}`}
                  >
                    <Globe
                      className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{completedPlatformCounts.web}</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    title={`أندرويد: ${completedPlatformCounts.android}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.463 11.463 0 00-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48A10.78 10.78 0 001 18h22a10.78 10.78 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
                    </svg>
                    <span>{completedPlatformCounts.android}</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    title={`أبل: ${completedPlatformCounts.apple}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.82 1.13-1.97 1.01-3.11-.98.04-2.16.65-2.86 1.47-.62.72-1.17 1.89-1.02 3.01 1.09.08 2.2-.55 2.87-1.37z" />
                    </svg>
                    <span>{completedPlatformCounts.apple}</span>
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#F3F4F6]/90 leading-8">
                التعريف بمشروع مِحداق (mihdaq.shulahx.com) كمشروع مستقل، مع نظرة
                هادئة على المشاريع الأخرى قيد الإعداد والتطوير.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5A93C]">
              <span>استكشف المشاريع</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* Featured Practical Articles */}
      <section className="space-y-8 pt-6 border-t border-[rgba(218,165,58,0.2)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#E5A93C]">
              مقالات عملية مختارة
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              خلاصات تطبيقية جاهزة للقراءة
            </h2>
          </div>
          <a
            href="/lessons"
            onClick={(e) => handleLink(e, '/lessons')}
            className="text-xs font-semibold text-[#E5A93C] hover:underline whitespace-nowrap"
          >
            عرض جميع الدروس والمقالات
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredLessons.map((article) => (
            <a
              key={article.slug}
              href={`/lessons/${article.slug}`}
              onClick={(e) => handleLink(e, `/lessons/${article.slug}`)}
              className="group bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="text-xs text-[#B8BDC7] flex flex-wrap items-center gap-2">
                  <span className="text-[#E5A93C] font-medium">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#F3F4F6] group-hover:text-[#E5A93C] leading-snug transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[#B8BDC7] leading-8">
                  {article.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5A93C]">
                <span>قراءة المقال كاملاً</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Calm Spotlight on Mihdaq */}
      <section className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-[#071829] min-h-[220px] flex items-center justify-center">
            <EditorialImage
              src={SITE_IMAGES.mihdaqCoast}
              alt="شعار مشروع مِحداق (mihdaq.shulahx.com)"
              fallbackTitle={SITE_INFO.separateProject.name}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
            <div className="text-xs text-[#E5A93C] font-semibold">
              مشروع مستقل ومنفصل
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#E5A93C]">
              محداق
            </h2>

            <p className="text-sm sm:text-base text-[#F3F4F6]/90 leading-8">
              مشروع بحري رقمي مستقل يعمل على نطاقه الفرعي الخاص. يقدّم تجربة
              منفصلة بالكامل عن الموقع الشخصي، مع استمرار التطوير الهادئ لخدمة
              المهتمين بالبحر والصيد البحري.
            </p>

            <p className="text-xs text-[#B8BDC7]">
              {SITE_INFO.separateProject.mobileAppsNotice}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href="https://mihdaq.shulahx.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#16181D] bg-[#E5A93C] hover:bg-[#D4952A] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>محداق</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="/projects"
                onClick={(e) => handleLink(e, '/projects')}
                className="text-xs font-medium text-[#F3F4F6] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
              >
                تفاصيل صفحة المشاريع
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
