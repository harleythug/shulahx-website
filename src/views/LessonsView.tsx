import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getSortedLessons, LESSON_ARTICLES } from '../data/content';
import { getReadArticleSlugs, markArticleAsRead } from '../utils/readArticles';

interface LessonsViewProps {
  onNavigate: (path: string) => void;
}

export function LessonsView({ onNavigate }: LessonsViewProps) {
  const sortedArticles = getSortedLessons(LESSON_ARTICLES);
  const [readSlugs, setReadSlugs] = useState<Set<string>>(() =>
    getReadArticleSlugs()
  );

  useEffect(() => {
    const syncReadState = () => setReadSlugs(getReadArticleSlugs());
    syncReadState();
    window.addEventListener('storage', syncReadState);
    window.addEventListener('focus', syncReadState);
    return () => {
      window.removeEventListener('storage', syncReadState);
      window.removeEventListener('focus', syncReadState);
    };
  }, []);

  const handleArticleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    e.preventDefault();
    setReadSlugs(markArticleAsRead(slug));
    onNavigate(`/lessons/${slug}`);
  };

  return (
    <div className="max-w-4xl mx-auto pt-10 sm:pt-14 space-y-12">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">
          الدروس والمقالات
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          مقالات عملية ودروس مستخلصة من التجربة
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8 max-w-2xl">
          كتابات مستقلة ومباشرة تركز على الفائدة الواقعية؛ اختر أي مقال لقراءته
          كاملاً في صفحته المستقلة.
        </p>
      </header>

      {/* Uniform Equal-Height Articles Grid */}
      <nav
        aria-label="الدروس والمقالات"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 auto-rows-fr"
      >
        {sortedArticles.map((article, index) => {
          const articleNumber = sortedArticles.length - index;
          const isRead = readSlugs.has(article.slug);
          return (
            <a
              key={article.slug}
              href={`/lessons/${article.slug}`}
              onClick={(e) => handleArticleClick(e, article.slug)}
              title={article.title}
              className={`group relative h-full min-w-0 w-full text-right rounded-xl px-4 py-3.5 bg-[#22262F] border flex flex-col justify-center gap-2 transition-[opacity,filter,border-color,background-color] duration-250 ease-out ${
                isRead
                  ? 'opacity-[0.58] blur-[0.45px] border-[rgba(212,168,67,0.22)] hover:opacity-[0.82] hover:blur-0 hover:border-[#E5A93C] hover:bg-[#E5A93C]/10'
                  : 'border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:bg-[#E5A93C]/10'
              }`}
            >
              <div className="flex items-center justify-between gap-3 min-h-[22px]">
                <span className="text-xs font-mono tabular-nums font-semibold text-[#E5A93C]">
                  مقال {articleNumber}
                </span>
                {isRead && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold text-[#E5B84B] bg-[rgba(212,168,67,0.14)] border border-[rgba(212,168,67,0.35)] whitespace-nowrap shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>مقروء</span>
                  </span>
                )}
              </div>
              <span className="block w-full truncate text-sm font-semibold text-[#F3F4F6]/90 group-hover:text-[#F3F4F6] transition-colors">
                {article.title}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

interface LessonDetailViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function LessonDetailView({ slug, onNavigate }: LessonDetailViewProps) {
  const sortedArticles = getSortedLessons(LESSON_ARTICLES);
  const index = sortedArticles.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? sortedArticles[index] : sortedArticles[0];
  const nextArticle =
    sortedArticles[(index >= 0 ? index + 1 : 1) % sortedArticles.length];

  useEffect(() => {
    markArticleAsRead(article.slug);
  }, [article.slug]);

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
            {sec.heading && (
              <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C] leading-snug">
                {sec.heading}
              </h2>
            )}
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
