import { Fragment, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  getSortedLessons,
  LESSON_ARTICLES,
  STORY_STATIONS,
} from '../data/content';
import {
  getArticleCardImage,
  getArticleInlineImages,
  type ArticleInlineImage,
} from '../data/articleImages';
import { getReadArticleSlugs, markArticleAsRead } from '../utils/readArticles';
import { containsMihdaq, MihdaqText } from '../components/MihdaqText';
import { ShareBar } from '../components/ShareBar';

function EditorialFigure({
  image,
  floatSide,
}: {
  image: ArticleInlineImage;
  floatSide: 'left' | 'right';
}) {
  const floatClasses =
    floatSide === 'left'
      ? 'md:float-left md:mr-6'
      : 'md:float-right md:ml-6';
  const aspectClass = image.aspectClass ?? 'aspect-[4/3]';

  return (
    <figure
      className={`float-none w-full max-w-sm mx-auto my-5 md:clear-both md:w-[44%] md:max-w-[310px] md:mx-0 md:mt-1.5 md:mb-4 ${floatClasses}`}
    >
      <div
        className={`${aspectClass} w-full overflow-hidden rounded-lg bg-[#16181D]`}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover block"
        />
      </div>
    </figure>
  );
}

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
  const currentIndex = index >= 0 ? index : 0;
  const article = sortedArticles[currentIndex];
  const prevArticle = sortedArticles[currentIndex + 1];
  const nextArticle = sortedArticles[currentIndex - 1];

  const otherArticles = sortedArticles
    .filter(
      (a) =>
        a.slug !== article.slug &&
        a.slug !== prevArticle?.slug &&
        a.slug !== nextArticle?.slug
    )
    .slice(0, 2);

  const stationsNewestFirst = [...STORY_STATIONS].sort(
    (a, b) => b.number - a.number
  );
  const suggestedStation =
    stationsNewestFirst[currentIndex % stationsNewestFirst.length];

  const readAlsoItems: Array<{
    key: string;
    label: string;
    title: string;
    path: string;
  }> = [
    ...otherArticles.map((a) => ({
      key: `lesson-${a.slug}`,
      label: 'الدروس والمقالات',
      title: a.title,
      path: `/lessons/${a.slug}`,
    })),
    ...(suggestedStation
      ? [
          {
            key: `story-${suggestedStation.number}`,
            label: `مسيرتي · المحطة ${suggestedStation.number}`,
            title: suggestedStation.title,
            path: `/story/${suggestedStation.number}`,
          },
        ]
      : []),
  ];

  const sharePath = `/lessons/${article.slug}`;
  const inlineImages = getArticleInlineImages(article.slug);
  const articleCardImage = getArticleCardImage(article.slug);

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
          <MihdaqText text={article.title} />
        </h1>

        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8">
          <MihdaqText text={article.summary} />
        </p>
      </header>

      <ShareBar
        section="lessons"
        title={article.title}
        excerpt={article.summary}
        bodyText={article.sections
          .flatMap((sec) => [
            sec.heading,
            ...sec.paragraphs,
            ...(sec.points ?? []),
          ])
          .filter(Boolean)
          .join('\n')}
        path={sharePath}
        category={article.category}
        imageUrl={articleCardImage}
        fileSlug={article.slug}
      />

      <div className="space-y-10">
        {article.sections.map((sec, idx) => {
          const sectionImages = inlineImages.filter(
            (img) => img.inSectionIndex === idx
          );

          return (
            <section key={idx} className="flow-root space-y-4">
              {sec.heading && (
                <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C] leading-snug">
                  <MihdaqText text={sec.heading} />
                </h2>
              )}
              <div className="flow-root text-base sm:text-[17px] text-[#F3F4F6] leading-9">
                {sectionImages.map((img, imgIdx) => {
                  const globalIdx = inlineImages.indexOf(img);
                  return (
                    <EditorialFigure
                      key={`s-${idx}-img-${imgIdx}`}
                      image={img}
                      floatSide={globalIdx % 2 === 0 ? 'right' : 'left'}
                    />
                  );
                })}
                {sec.paragraphs.map((p, pIdx) => {
                  const paraImages =
                    idx === 0
                      ? inlineImages.filter(
                          (img) => img.beforeParagraphIndex === pIdx
                        )
                      : [];

                  return (
                    <Fragment key={pIdx}>
                      {paraImages.map((img, imgIdx) => {
                        const globalIdx = inlineImages.indexOf(img);
                        return (
                          <EditorialFigure
                            key={`p-${pIdx}-img-${imgIdx}`}
                            image={img}
                            floatSide={globalIdx % 2 === 0 ? 'right' : 'left'}
                          />
                        );
                      })}
                      <p className="mb-4 last:mb-0">
                        <MihdaqText text={p} />
                      </p>
                    </Fragment>
                  );
                })}
              </div>
              {sec.points && sec.points.length > 0 && (
                <ul className="clear-both bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-5 sm:p-6 space-y-3 text-sm sm:text-base text-[#F3F4F6] leading-8 list-disc list-inside">
                  {sec.points.map((pt, ptIdx) => (
                    <li key={ptIdx}>
                      <MihdaqText text={pt} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {/* Previous / Next Article Navigation */}
      <div className="pt-8 border-t border-[rgba(218,165,58,0.2)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevArticle ? (
          <a
            href={`/lessons/${prevArticle.slug}`}
            onClick={(e) => handleLink(e, `/lessons/${prevArticle.slug}`)}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center gap-3 transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-[#E5A93C] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#B8BDC7]">السابق</div>
              <div className="text-sm font-semibold text-[#F3F4F6] truncate mt-0.5">
                {prevArticle.title}
              </div>
            </div>
          </a>
        ) : (
          <a
            href="/lessons"
            onClick={(e) => handleLink(e, '/lessons')}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center gap-3 transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-[#E5A93C] shrink-0" />
            <div className="text-sm font-semibold text-[#F3F4F6]">
              العودة إلى جميع الدروس والمقالات
            </div>
          </a>
        )}

        {nextArticle ? (
          <a
            href={`/lessons/${nextArticle.slug}`}
            onClick={(e) => handleLink(e, `/lessons/${nextArticle.slug}`)}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#B8BDC7]">التالي</div>
              <div className="text-sm font-semibold text-[#F3F4F6] truncate mt-0.5">
                {nextArticle.title}
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-[#E5A93C] shrink-0" />
          </a>
        ) : (
          <a
            href="/story"
            onClick={(e) => handleLink(e, '/story')}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#B8BDC7]">التالي</div>
              <div className="text-sm font-semibold text-[#E5A93C] truncate mt-0.5">
                استعراض محطات مسيرتي
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-[#E5A93C] shrink-0" />
          </a>
        )}
      </div>

      {/* Read Also Section */}
      {readAlsoItems.length > 0 && (
        <section
          aria-label="اقرأ أيضاً"
          className="pt-8 border-t border-[rgba(218,165,58,0.2)] space-y-4"
        >
          <h2 className="text-lg font-bold text-[#E5A93C]">اقرأ أيضاً</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 auto-rows-fr">
            {readAlsoItems.map((item) =>
              containsMihdaq(item.title) ? (
                <div
                  key={item.key}
                  role="link"
                  tabIndex={0}
                  onClick={() => onNavigate(item.path)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigate(item.path);
                    }
                  }}
                  className="group cursor-pointer h-full bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-4 flex flex-col justify-between gap-2.5 transition-colors"
                >
                  <span className="text-xs font-semibold text-[#E5A93C]">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-[#F3F4F6] group-hover:text-[#E5A93C] leading-6 transition-colors">
                    <MihdaqText text={item.title} />
                  </span>
                </div>
              ) : (
                <a
                  key={item.key}
                  href={item.path}
                  onClick={(e) => handleLink(e, item.path)}
                  className="group h-full bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-4 flex flex-col justify-between gap-2.5 transition-colors"
                >
                  <span className="text-xs font-semibold text-[#E5A93C]">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-[#F3F4F6] group-hover:text-[#E5A93C] leading-6 transition-colors">
                    {item.title}
                  </span>
                </a>
              )
            )}
          </div>
        </section>
      )}
    </article>
  );
}
