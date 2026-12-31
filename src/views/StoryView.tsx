import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  getSortedLessons,
  LESSON_ARTICLES,
  STORY_STATIONS,
} from '../data/content';
import { SITE_INFO } from '../siteConfig';
import { containsMihdaq, MihdaqText } from '../components/MihdaqText';
import { ShareBar } from '../components/ShareBar';

interface StoryViewProps {
  onNavigate: (path: string) => void;
}

export function StoryView({ onNavigate }: StoryViewProps) {
  const displayStations = [...STORY_STATIONS].sort(
    (a, b) => b.number - a.number
  );

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-4xl mx-auto pt-10 sm:pt-14 space-y-12">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">
          مسيرتي · {SITE_INFO.motto}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          محطات الرحلة الشخصية (1 إلى {STORY_STATIONS.length})
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8 max-w-2xl">
          محطات مترابطة توثّق كيف تشكّلت تجربة «{SITE_INFO.brandName}» خطوة
          بخطوة؛ اختر أي محطة لقراءتها كاملة في صفحتها المستقلة.
        </p>
      </header>

      {/* Uniform Equal-Height Station Grid */}
      <nav
        aria-label="محطات مسيرتي"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 auto-rows-fr"
      >
        {displayStations.map((station) => {
          const cardDisplayTitle = station.cardTitle ?? station.title;
          const titleClass = station.cardTitle
            ? 'block w-full text-sm font-semibold leading-snug text-[#F3F4F6]/90 group-hover:text-[#F3F4F6] transition-colors'
            : 'block w-full truncate text-sm font-semibold text-[#F3F4F6]/90 group-hover:text-[#F3F4F6] transition-colors';

          return containsMihdaq(cardDisplayTitle) ? (
            <div
              key={station.number}
              role="link"
              tabIndex={0}
              onClick={() => onNavigate(`/story/${station.number}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate(`/story/${station.number}`);
                }
              }}
              title={cardDisplayTitle}
              className="group cursor-pointer h-full min-w-0 w-full text-right rounded-xl px-4 py-3.5 bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 transition-colors flex flex-col justify-center gap-1.5"
            >
              <span className="text-xs font-mono tabular-nums font-semibold text-[#E5A93C]">
                المحطة {station.number}
              </span>
              <span className={titleClass}>
                <MihdaqText text={cardDisplayTitle} />
              </span>
            </div>
          ) : (
            <a
              key={station.number}
              href={`/story/${station.number}`}
              onClick={(e) => handleLink(e, `/story/${station.number}`)}
              title={cardDisplayTitle}
              className="group h-full min-w-0 w-full text-right rounded-xl px-4 py-3.5 bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 transition-colors flex flex-col justify-center gap-1.5"
            >
              <span className="text-xs font-mono tabular-nums font-semibold text-[#E5A93C]">
                المحطة {station.number}
              </span>
              <span className={titleClass}>{cardDisplayTitle}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

interface StoryStationDetailViewProps {
  stationNumber: number;
  onNavigate: (path: string) => void;
}

export function StoryStationDetailView({
  stationNumber,
  onNavigate,
}: StoryStationDetailViewProps) {
  const station =
    STORY_STATIONS.find((s) => s.number === stationNumber) ?? STORY_STATIONS[0];
  const prevStation = STORY_STATIONS.find((s) => s.number === station.number - 1);
  const nextStation = STORY_STATIONS.find((s) => s.number === station.number + 1);
  const sortedArticles = getSortedLessons(LESSON_ARTICLES);

  const otherStations = [...STORY_STATIONS]
    .sort((a, b) => b.number - a.number)
    .filter(
      (s) =>
        s.number !== station.number &&
        s.number !== prevStation?.number &&
        s.number !== nextStation?.number
    )
    .slice(0, 2);

  const suggestedArticle =
    sortedArticles[(station.number - 1) % sortedArticles.length];

  const readAlsoItems: Array<{
    key: string;
    label: string;
    title: string;
    path: string;
  }> = [
    ...otherStations.map((s) => ({
      key: `story-${s.number}`,
      label: `المحطة ${s.number}`,
      title: s.title,
      path: `/story/${s.number}`,
    })),
    ...(suggestedArticle
      ? [
          {
            key: `lesson-${suggestedArticle.slug}`,
            label: 'الدروس والمقالات',
            title: suggestedArticle.title,
            path: `/lessons/${suggestedArticle.slug}`,
          },
        ]
      : []),
  ];

  const shareTitle = `المحطة ${station.number}: ${station.title}`;
  const sharePath = `/story/${station.number}`;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="max-w-3xl mx-auto pt-10 sm:pt-14 space-y-10">
      <nav aria-label="مسار القراءة" className="text-xs text-[#B8BDC7] flex items-center gap-2">
        <a
          href="/story"
          onClick={(e) => handleLink(e, '/story')}
          className="text-[#E5A93C] hover:underline"
        >
          مسيرتي (المحطات 1–{STORY_STATIONS.length})
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-mono tabular-nums">المحطة {station.number}</span>
      </nav>

      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">
          {station.phase}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#F3F4F6] leading-snug">
          {station.number}. <MihdaqText text={station.title} />
        </h1>
        {station.summary && (
          <p className="text-base text-[#B8BDC7] leading-8">
            <MihdaqText text={station.summary} />
          </p>
        )}
      </header>

      <ShareBar
        section="story"
        title={shareTitle}
        excerpt={station.summary.trim() || station.takeaway}
        bodyText={[...station.paragraphs, station.takeaway].join('\n')}
        path={sharePath}
        category={station.phase}
        fileSlug={`story-${station.number}`}
      />

      <div className="space-y-6 text-base sm:text-[17px] text-[#F3F4F6] leading-9">
        {station.paragraphs.map((para, idx) => (
          <p key={idx}>
            <MihdaqText text={para} />
          </p>
        ))}
      </div>

      {/* Station Takeaway Box */}
      <div className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-6 space-y-2">
        <div className="text-xs font-semibold text-[#E5A93C]">
          خلاصة المحطة {station.number}
        </div>
        <p className="text-base font-medium text-[#F3F4F6] leading-8">
          <MihdaqText text={station.takeaway} />
        </p>
      </div>

      {/* Previous / Next Station Navigation */}
      <div className="pt-8 border-t border-[rgba(218,165,58,0.2)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevStation ? (
          containsMihdaq(prevStation.title) ? (
            <div
              role="link"
              tabIndex={0}
              onClick={() => onNavigate(`/story/${prevStation.number}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate(`/story/${prevStation.number}`);
                }
              }}
              className="cursor-pointer bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center gap-3 transition-colors"
            >
              <ArrowRight className="w-4 h-4 text-[#E5A93C] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs text-[#B8BDC7]">المحطة السابقة</div>
                <div className="text-sm font-semibold text-[#F3F4F6] truncate mt-0.5">
                  {prevStation.number}. <MihdaqText text={prevStation.title} />
                </div>
              </div>
            </div>
          ) : (
            <a
              href={`/story/${prevStation.number}`}
              onClick={(e) => handleLink(e, `/story/${prevStation.number}`)}
              className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center gap-3 transition-colors"
            >
              <ArrowRight className="w-4 h-4 text-[#E5A93C] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs text-[#B8BDC7]">المحطة السابقة</div>
                <div className="text-sm font-semibold text-[#F3F4F6] truncate mt-0.5">
                  {prevStation.number}. {prevStation.title}
                </div>
              </div>
            </a>
          )
        ) : (
          <a
            href="/story"
            onClick={(e) => handleLink(e, '/story')}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center gap-3 transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-[#E5A93C] shrink-0" />
            <div className="text-sm font-semibold text-[#F3F4F6]">
              العودة إلى فهرس المحطات
            </div>
          </a>
        )}

        {nextStation ? (
          containsMihdaq(nextStation.title) ? (
            <div
              role="link"
              tabIndex={0}
              onClick={() => onNavigate(`/story/${nextStation.number}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate(`/story/${nextStation.number}`);
                }
              }}
              className="cursor-pointer bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="min-w-0">
                <div className="text-xs text-[#B8BDC7]">المحطة التالية</div>
                <div className="text-sm font-semibold text-[#F3F4F6] truncate mt-0.5">
                  {nextStation.number}. <MihdaqText text={nextStation.title} />
                </div>
              </div>
              <ArrowLeft className="w-4 h-4 text-[#E5A93C] shrink-0" />
            </div>
          ) : (
            <a
              href={`/story/${nextStation.number}`}
              onClick={(e) => handleLink(e, `/story/${nextStation.number}`)}
              className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="min-w-0">
                <div className="text-xs text-[#B8BDC7]">المحطة التالية</div>
                <div className="text-sm font-semibold text-[#F3F4F6] truncate mt-0.5">
                  {nextStation.number}. {nextStation.title}
                </div>
              </div>
              <ArrowLeft className="w-4 h-4 text-[#E5A93C] shrink-0" />
            </a>
          )
        ) : (
          <a
            href="/lessons"
            onClick={(e) => handleLink(e, '/lessons')}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-lg p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#B8BDC7]">الخطوة التالية</div>
              <div className="text-sm font-semibold text-[#E5A93C] truncate mt-0.5">
                الانتقال إلى الدروس والمقالات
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
