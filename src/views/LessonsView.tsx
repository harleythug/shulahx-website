import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LESSON_ARTICLES } from '../data/content';

interface LessonsViewProps {
  onNavigate: (path: string) => void;
}

export function LessonsView({ onNavigate }: LessonsViewProps) {
  const practicalArticles = LESSON_ARTICLES.filter((a) => a.featured);
  const reflectiveArticles = LESSON_ARTICLES.filter((a) => !a.featured);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-4xl mx-auto pt-10 sm:pt-14 space-y-16">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">
          الدروس والمقالات
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          مقالات عملية ودروس مستخلصة من التجربة
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8 max-w-2xl">
          كتابات مستقلة ومباشرة تركز على الفائدة الواقعية: كيف تبدأ بناء مشروعك
          الأول بدون خبرة برمجية، قواعد الاحتياط قبل رحلات الصيد البحري، وتأملات
          في المثابرة وبناء الحضور الرقمي الهادئ.
        </p>
      </header>

      {/* Two Featured Practical Articles */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
          المقالان العمليان الرئيسيان
        </h2>

        <div className="grid grid-cols-1 gap-6">
          {practicalArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-6 sm:p-8 space-y-4 transition-colors"
            >
              <div className="text-xs text-[#B8BDC7] flex flex-wrap items-center gap-2">
                <span className="text-[#E5A93C] font-semibold">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F3F4F6] leading-snug">
                <a
                  href={`/lessons/${article.slug}`}
                  onClick={(e) => handleLink(e, `/lessons/${article.slug}`)}
                  className="hover:text-[#E5A93C] transition-colors"
                >
                  {article.title}
                </a>
              </h3>

              <p className="text-sm sm:text-base text-[#F3F4F6]/90 leading-8">
                {article.summary}
              </p>

              <div className="pt-2">
                <a
                  href={`/lessons/${article.slug}`}
                  onClick={(e) => handleLink(e, `/lessons/${article.slug}`)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#16181D] bg-[#E5A93C] hover:bg-[#D4952A] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>اقرأ المقال كاملاً</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Independent Reflective Lessons */}
      <section className="space-y-6 pt-8 border-t border-[rgba(218,165,58,0.2)]">
        <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
          محطات ومقالات تأملية مستقلة
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reflectiveArticles.map((article) => (
            <a
              key={article.slug}
              href={`/lessons/${article.slug}`}
              onClick={(e) => handleLink(e, `/lessons/${article.slug}`)}
              className="group bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-6 flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="text-xs text-[#B8BDC7] flex flex-wrap items-center gap-2">
                  <span className="text-[#E5A93C]">{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#F3F4F6] group-hover:text-[#E5A93C] leading-snug transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[#B8BDC7] leading-7">
                  {article.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C]">
                <span>قراءة المقال</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

interface LessonDetailViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function LessonDetailView({ slug, onNavigate }: LessonDetailViewProps) {
  const index = LESSON_ARTICLES.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? LESSON_ARTICLES[index] : LESSON_ARTICLES[0];
  const nextArticle =
    LESSON_ARTICLES[(index >= 0 ? index + 1 : 1) % LESSON_ARTICLES.length];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="max-w-3xl mx-auto pt-10 sm:pt-14 space-y-12">
      <nav aria-label="مسار المقال" className="text-xs text-[#B8BDC7] flex items-center gap-2">
        <a
          href="/lessons"
          onClick={(e) => handleLink(e, '/lessons')}
          className="text-[#E5A93C] hover:underline"
        >
          الدروس والمقالات
        </a>
        <span aria-hidden="true">/</span>
        <span className="truncate">{article.title}</span>
      </nav>

      <header className="space-y-5 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs text-[#B8BDC7] flex flex-wrap items-center gap-2">
          <span className="text-[#E5A93C] font-semibold">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#F3F4F6] leading-snug">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8">
          {article.summary}
        </p>
      </header>

      <div className="space-y-10">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C] leading-snug">
              {sec.heading}
            </h2>
            <div className="space-y-4 text-base sm:text-[17px] text-[#F3F4F6] leading-9">
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>
            {sec.points && sec.points.length > 0 && (
              <ul className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-5 sm:p-6 space-y-3 text-sm sm:text-base text-[#F3F4F6] leading-8 list-disc list-inside">
                {sec.points.map((pt, ptIdx) => (
                  <li key={ptIdx}>{pt}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Article Navigation */}
      <div className="pt-8 border-t border-[rgba(218,165,58,0.2)] flex flex-wrap items-center justify-between gap-4">
        <a
          href="/lessons"
          onClick={(e) => handleLink(e, '/lessons')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#B8BDC7] hover:text-[#E5A93C] transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى جميع الدروس والمقالات</span>
        </a>

        {nextArticle && nextArticle.slug !== article.slug && (
          <a
            href={`/lessons/${nextArticle.slug}`}
            onClick={(e) => handleLink(e, `/lessons/${nextArticle.slug}`)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5A93C] hover:underline"
          >
            <span>المقال التالي: {nextArticle.title}</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </a>
        )}
      </div>
    </article>
  );
}
