import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  downloadFacebookCard,
  downloadInstagramCard,
} from '../utils/instagramCard';
import {
  buildFacebookShareCaption,
  buildFacebookSharerUrl,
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
  tags?: string[];
  imageUrl?: string;
  fileSlug?: string;
  compact?: boolean;
}

export function ShareBar({
  section,
  title,
  excerpt,
  path,
  category,
  tags,
  imageUrl,
  fileSlug,
  compact = false,
}: ShareBarProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busyCard, setBusyCard] = useState<'instagram' | 'facebook' | null>(
    null
  );
  const timerRef = useRef<number | null>(null);

  const canonicalUrl = buildCanonicalUrl(path);
  const payload: ShareItemPayload = {
    section,
    title,
    excerpt,
    url: canonicalUrl,
    category,
    tags,
    imageUrl,
    fileSlug,
  };

  const xIntentUrl = buildXIntentUrl(payload);
  const facebookSharerUrl = buildFacebookSharerUrl(payload);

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
    // Automatic clipboard fallback if new-tab navigation is blocked
    const copied = await copyTextToClipboard(buildXShareText(payload));
    if (copied && typeof window !== 'undefined' && window.self !== window.top) {
      showTemporaryStatus('تم نسخ منشور X احتياطياً');
    }
  };

  const handleFacebookShareClick = async () => {
    const caption = buildFacebookShareCaption(payload);
    const copied = await copyTextToClipboard(caption);
    if (copied) {
      showTemporaryStatus('تم تجهيز ونسخ نص فيسبوك');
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
    if (busyCard !== null) return;
    setBusyCard('instagram');
    try {
      const ok = await downloadInstagramCard(payload);
      if (ok) {
        showTemporaryStatus('تم تحميل صورة إنستغرام');
      }
    } finally {
      setBusyCard(null);
    }
  };

  const handleDownloadFacebookImage = async () => {
    if (busyCard !== null) return;
    setBusyCard('facebook');
    try {
      const ok = await downloadFacebookCard(payload);
      if (ok) {
        showTemporaryStatus('تم تحميل صورة فيسبوك');
      }
    } finally {
      setBusyCard(null);
    }
  };

  const baseButtonClass = compact
    ? 'inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-md transition-colors min-w-0 max-w-full cursor-pointer'
    : 'inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 px-2.5 md:px-2 py-2 text-xs md:text-[11px] font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors min-w-0 whitespace-nowrap cursor-pointer';

  return (
    <div
      aria-label="مشاركة المحتوى"
      onClick={(e) => e.stopPropagation()}
      className={
        compact
          ? 'w-full max-w-full overflow-hidden bg-[#16181D]/60 border border-[rgba(218,165,58,0.2)] rounded-lg p-2 space-y-2'
          : 'w-full max-w-full overflow-hidden bg-[#22262F]/80 border border-[rgba(218,165,58,0.22)] rounded-xl px-3 sm:px-3.5 py-2.5 space-y-2'
      }
    >
      <div
        className={
          compact
            ? 'flex flex-wrap items-center gap-1.5 w-full'
            : 'w-full flex flex-wrap md:flex-nowrap items-center md:justify-between gap-1.5 min-w-0'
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

        <a
          href={facebookSharerUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleFacebookShareClick}
          className={baseButtonClass}
          title="مشاركة على فيسبوك"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
            aria-hidden="true"
          >
            <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
          </svg>
          <span className="truncate">مشاركة على فيسبوك</span>
        </a>

        <button
          type="button"
          onClick={handleDownloadFacebookImage}
          disabled={busyCard !== null}
          className={`${baseButtonClass} disabled:opacity-60`}
          title="تحميل صورة فيسبوك (1200×630)"
        >
          <Download className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {busyCard === 'facebook' ? 'جاري التجهيز...' : 'صورة فيسبوك'}
          </span>
        </button>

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
          disabled={busyCard !== null}
          className={`${baseButtonClass} disabled:opacity-60`}
          title="تحميل صورة إنستغرام (1080×1080)"
        >
          <Download className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {busyCard === 'instagram' ? 'جاري التجهيز...' : 'تحميل صورة إنستغرام'}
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
            <ExternalLink className="w-3 h-3 text-[#B8BDC7] shrink-0 md:hidden" aria-hidden="true" />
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
