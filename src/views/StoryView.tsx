import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STORY_STATIONS } from '../data/content';
import { SITE_INFO } from '../siteConfig';

interface StoryViewProps {
  onNavigate: (path: string) => void;
}

export function StoryView({ onNavigate }: StoryViewProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-4xl mx-auto pt-10 sm:pt-14 space-y-14">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">
          قصتي · {SITE_INFO.motto}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          محطات الرحلة الشخصية (1 إلى 9)
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8 max-w-2xl">
          تسع محطات مترابطة توثّق كيف تشكّلت تجربة «{SITE_INFO.brandName}» خطوة
          بخطوة؛ يمكنك قراءة ملخص كل محطة هنا أو فتح أي محطة في صفحتها المستقلة
          لقراءتها كاملة بهدوء.
        </p>
      </header>

      {/* Quick Station Number Bar (1..9) */}
      <nav aria-label="الانتقال السريع بين المحطات" className="flex flex-wrap gap-2">
        {STORY_STATIONS.map((station) => (
          <a
            key={station.number}
            href={`/story/${station.number}`}
            onClick={(e) => handleLink(e, `/story/${station.number}`)}
            className="px-3.5 py-2 text-xs font-semibold font-mono tabular-nums text-[#F3F4F6] bg-[#22262F] hover:bg-[#E5A93C] hover:text-[#16181D] border border-[rgba(218,165,58,0.25)] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            المحطة {station.number}
          </a>
        ))}
      </nav>

      {/* All 9 Numbered Stations */}
      <div className="space-y-6">
        {STORY_STATIONS.map((station) => (
          <article
            key={station.number}
            id={`station-${station.number}`}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-6 sm:p-8 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#B8BDC7] flex items-center gap-2">
                <span className="font-mono tabular-nums text-[#E5A93C] font-semibold">
                  0{station.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{station.phase}</span>
              </div>
              <a
                href={`/story/${station.number}`}
                onClick={(e) => handleLink(e, `/story/${station.number}`)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:underline whitespace-nowrap shrink-0"
              >
                <span>قراءة المحطة كاملة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C] leading-snug">
              <a
                href={`/story/${station.number}`}
                onClick={(e) => handleLink(e, `/story/${station.number}`)}
                className="hover:text-[#F3F4F6] transition-colors"
              >
                {station.number}. {station.title}
              </a>
            </h2>

            <p className="text-sm sm:text-base text-[#F3F4F6]/90 leading-8">
              {station.paragraphs[0]}
            </p>

            <div className="pt-3 border-t border-[rgba(218,165,58,0.16)] text-xs sm:text-sm text-[#B8BDC7] leading-7">
              <span className="text-[#E5A93C] font-semibold">الخلاصة: </span>
              {station.takeaway}
            </div>
          </article>
        ))}
      </div>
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
          قصتي (المحطات 1–9)
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-mono tabular-nums">المحطة {station.number}</span>
      </nav>

      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">
          {station.phase}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#F3F4F6] leading-snug">
          {station.number}. {station.title}
        </h1>
        <p className="text-base text-[#B8BDC7] leading-8">{station.summary}</p>
      </header>

      <div className="space-y-6 text-base sm:text-[17px] text-[#F3F4F6] leading-9">
        {station.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {/* Station Takeaway Box */}
      <div className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-6 space-y-2">
        <div className="text-xs font-semibold text-[#E5A93C]">
          خلاصة المحطة {station.number}
        </div>
        <p className="text-base font-medium text-[#F3F4F6] leading-8">
          {station.takeaway}
        </p>
      </div>

      {/* Previous / Next Station Navigation */}
      <div className="pt-8 border-t border-[rgba(218,165,58,0.2)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevStation ? (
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
    </article>
  );
}
