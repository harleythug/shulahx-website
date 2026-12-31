import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import { downloadInstagramCard } from '../utils/instagramCard';
import {
  buildInstagramCaption,
  buildXIntentUrl,
  buildXShareText,
  type ShareItemPayload,
  type ShareSection,
} from '../utils/shareText';
import { buildCanonicalUrl } from '../utils/siteUrls';

export interface ShareBarProps {
  section: ShareSection;
  title: string;
  excerpt: string;
  path: string;
  category?: string;
  fileSlug?: string;
  compact?: boolean;
}

export function ShareBar({
  section,
  title,
  excerpt,
  path,
  category,
  fileSlug,
  compact = false,
}: ShareBarProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const timerRef = useRef<number | null>(null);

  const canonicalUrl = buildCanonicalUrl(path);
  const payload: ShareItemPayload = {
    section,
    title,
    excerpt,
    url: canonicalUrl,
    category,
    fileSlug,
  };

  const xIntentUrl = buildXIntentUrl(payload);

  const showTemporaryStatus = (message: string) => {
    setStatusMessage(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
      timerRef.current = null;
    }, 2600);
  };

  const handleXShareClick = async () => {
    // Automatic clipboard fallback in case new-tab navigation is blocked by an embedded frame or browser setting
    const copied = await copyTextToClipboard(buildXShareText(payload));
    if (copied && typeof window !== 'undefined' && window.self !== window.top) {
      showTemporaryStatus('تم نسخ منشور X احتياطياً');
    }
  };

  const handleCopyInstagramCaption = async () => {
    const caption = buildInstagramCaption(payload);
    const copied = await copyTextToClipboard(caption);
    if (copied) {
      showTemporaryStatus('تم نسخ النص');
    }
  };

  const handleDownloadInstagramImage = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const ok = await downloadInstagramCard(payload);
      if (ok) {
        showTemporaryStatus('تم تحميل الصورة');
      }
    } finally {
      setIsDownloading(false);
    }
  };

  const baseButtonClass = compact
    ? 'inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-md transition-colors min-w-0 max-w-full cursor-pointer'
    : 'inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors min-w-0 max-w-full cursor-pointer';

  return (
    <div
      aria-label="مشاركة المحتوى"
      onClick={(e) => e.stopPropagation()}
      className={
        compact
          ? 'w-full max-w-full overflow-hidden bg-[#16181D]/60 border border-[rgba(218,165,58,0.2)] rounded-lg p-2 space-y-2'
          : 'w-full max-w-full overflow-hidden bg-[#22262F]/80 border border-[rgba(218,165,58,0.22)] rounded-xl px-3.5 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3'
      }
    >
      <div
        className={
          compact
            ? 'flex flex-wrap items-center gap-1.5 w-full'
            : 'w-full sm:w-auto flex flex-wrap items-center gap-2 min-w-0'
        }
      >
        <a
          href={xIntentUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleXShareClick}
          className={baseButtonClass}
          title="مشاركة على X"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span className="truncate">مشاركة على X</span>
        </a>

        <button
          type="button"
          onClick={handleCopyInstagramCaption}
          className={baseButtonClass}
          title="تجهيز نص إنستغرام"
        >
          <Copy className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">تجهيز نص إنستغرام</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadInstagramImage}
          disabled={isDownloading}
          className={`${baseButtonClass} disabled:opacity-60`}
          title="تحميل صورة إنستغرام"
        >
          <Download className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {isDownloading ? 'جاري التجهيز...' : 'تحميل صورة إنستغرام'}
          </span>
        </button>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className={baseButtonClass}
          title="فتح إنستغرام"
        >
          <Instagram className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">فتح إنستغرام</span>
          {!compact && (
            <ExternalLink className="w-3 h-3 text-[#B8BDC7] shrink-0" aria-hidden="true" />
          )}
        </a>
      </div>

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className={
            compact
              ? 'inline-flex items-center gap-1 text-[11px] font-semibold text-[#E5A93C]'
              : 'inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C]'
          }
        >
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}
    </div>
  );
}
