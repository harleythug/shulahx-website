import { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Instagram,
  X,
} from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  downloadFacebookCard,
  downloadInstagramCard,
  downloadLinkedInCard,
} from '../utils/instagramCard';
import {
  buildFacebookShareCaption,
  buildFacebookSharerUrl,
  buildInstagramCaption,
  buildLinkedInShareCaption,
  buildLinkedInSharerUrl,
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
  const [statusTone, setStatusTone] = useState<'success' | 'warning'>('success');
  const [fallbackCopyText, setFallbackCopyText] = useState<string | null>(null);
  const [busyCard, setBusyCard] = useState<
    'instagram' | 'facebook' | 'linkedin' | null
  >(null);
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
  const linkedInSharerUrl = buildLinkedInSharerUrl(payload);

  const showTemporaryStatus = (
    message: string,
    options?: { tone?: 'success' | 'warning'; durationMs?: number }
  ) => {
    const tone = options?.tone ?? 'success';
    const durationMs = options?.durationMs ?? 2800;
    setStatusTone(tone);
    setStatusMessage(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
      timerRef.current = null;
    }, durationMs);
  };

  const handleXShareClick = async () => {
    setFallbackCopyText(null);
    // Automatic clipboard fallback if new-tab navigation is blocked
    const copied = await copyTextToClipboard(buildXShareText(payload));
    if (copied && typeof window !== 'undefined' && window.self !== window.top) {
      showTemporaryStatus('تم نسخ منشور X احتياطياً');
    }
  };

  const handleFacebookShareClick = () => {
    const caption = buildFacebookShareCaption(payload);
    // Start clipboard copy synchronously during the click gesture before the new tab takes focus
    const copyPromise = copyTextToClipboard(caption);

    const downloadPromise =
      busyCard !== null
        ? Promise.resolve(false)
        : (() => {
            setBusyCard('facebook');
            return downloadFacebookCard(payload).finally(() => {
              setBusyCard(null);
            });
          })();

    void Promise.all([copyPromise, downloadPromise]).then(
      ([copied, downloaded]) => {
        if (copied && downloaded) {
          setFallbackCopyText(null);
          showTemporaryStatus(
            'تم تنزيل البطاقة (1200×630) ونسخ النص — أرفق الصورة يدوياً داخل فيسبوك',
            { tone: 'success', durationMs: 6000 }
          );
        } else if (!copied && downloaded) {
          setFallbackCopyText(caption);
          showTemporaryStatus(
            'تم تنزيل البطاقة (1200×630) وتعذّر النسخ التلقائي — انسخ النص أدناه وأرفق الصورة يدوياً داخل فيسبوك',
            { tone: 'warning', durationMs: 7500 }
          );
        } else if (copied && !downloaded) {
          setFallbackCopyText(null);
          showTemporaryStatus(
            'تم نسخ النص والهاشتاقات — تعذّر تنزيل البطاقة (1200×630) تلقائياً، أعد المحاولة',
            { tone: 'warning', durationMs: 6000 }
          );
        } else {
          setFallbackCopyText(caption);
          showTemporaryStatus(
            'تعذّر النسخ التلقائي وتنزيل البطاقة — انسخ النص أدناه يدوياً',
            { tone: 'warning', durationMs: 7000 }
          );
        }
      }
    );
  };

  const handleInstagramShareClick = () => {
    const caption = buildInstagramCaption(payload);
    const copyPromise = copyTextToClipboard(caption);

    const downloadPromise =
      busyCard !== null
        ? Promise.resolve(false)
        : (() => {
            setBusyCard('instagram');
            return downloadInstagramCard(payload).finally(() => {
              setBusyCard(null);
            });
          })();

    void Promise.all([copyPromise, downloadPromise]).then(
      ([copied, downloaded]) => {
        if (copied && downloaded) {
          setFallbackCopyText(null);
          showTemporaryStatus(
            'تم نسخ النص وتحميل الصورة (1080×1080) — افتح إنستغرام وأرفقها يدوياً',
            { tone: 'success', durationMs: 6000 }
          );
        } else if (!copied && downloaded) {
          setFallbackCopyText(caption);
          showTemporaryStatus(
            'تم تحميل الصورة (1080×1080) وتعذّر النسخ التلقائي — انسخ النص أدناه وأرفقها يدوياً داخل إنستغرام',
            { tone: 'warning', durationMs: 7500 }
          );
        } else if (copied && !downloaded) {
          setFallbackCopyText(null);
          showTemporaryStatus(
            'تم نسخ النص والهاشتاقات — تعذّر تحميل الصورة (1080×1080) تلقائياً، أعد المحاولة',
            { tone: 'warning', durationMs: 6000 }
          );
        } else {
          setFallbackCopyText(caption);
          showTemporaryStatus(
            'تعذّر النسخ التلقائي وتحميل الصورة — انسخ النص أدناه يدوياً',
            { tone: 'warning', durationMs: 7000 }
          );
        }
      }
    );
  };

  const handleLinkedInShareClick = () => {
    const caption = buildLinkedInShareCaption(payload);
    // Start clipboard copy synchronously during the click gesture before the new tab takes focus
    const copyPromise = copyTextToClipboard(caption);

    const downloadPromise =
      busyCard !== null
        ? Promise.resolve(false)
        : (() => {
            setBusyCard('linkedin');
            return downloadLinkedInCard(payload).finally(() => {
              setBusyCard(null);
            });
          })();

    void Promise.all([copyPromise, downloadPromise]).then(
      ([copied, downloaded]) => {
        if (copied && downloaded) {
          setFallbackCopyText(null);
          showTemporaryStatus(
            'تم نسخ النص وتنزيل البطاقة — ألصق النص وأرفق الصورة يدوياً داخل لينكدإن',
            { tone: 'success', durationMs: 6000 }
          );
        } else if (!copied && downloaded) {
          setFallbackCopyText(caption);
          showTemporaryStatus(
            'تم تنزيل البطاقة (1200×630) وتعذّر النسخ التلقائي — انسخ النص أدناه وأرفق الصورة يدوياً داخل لينكدإن',
            { tone: 'warning', durationMs: 7500 }
          );
        } else if (copied && !downloaded) {
          setFallbackCopyText(null);
          showTemporaryStatus(
            'تم نسخ النص والهاشتاقات — تعذّر تنزيل البطاقة (1200×630) تلقائياً، أعد المحاولة',
            { tone: 'warning', durationMs: 6000 }
          );
        } else {
          setFallbackCopyText(caption);
          showTemporaryStatus(
            'تعذّر النسخ التلقائي وتنزيل البطاقة — انسخ النص أدناه يدوياً',
            { tone: 'warning', durationMs: 7000 }
          );
        }
      }
    );
  };

  const baseButtonClass = compact
    ? 'inline-flex flex-1 items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-md transition-colors min-w-0 whitespace-nowrap cursor-pointer'
    : 'inline-flex flex-1 items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 text-xs sm:text-[13px] font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors min-w-0 whitespace-nowrap cursor-pointer';

  return (
    <div
      aria-label="مشاركة المحتوى"
      onClick={(e) => e.stopPropagation()}
      className={
        compact
          ? 'w-full max-w-full overflow-hidden bg-[#16181D]/60 border border-[rgba(218,165,58,0.2)] rounded-lg p-2 space-y-2'
          : 'w-full max-w-full overflow-hidden bg-[#22262F]/80 border border-[rgba(218,165,58,0.22)] rounded-xl px-3.5 sm:px-4 py-3 space-y-2.5'
      }
    >
      <div
        className={
          compact
            ? 'grid grid-cols-2 gap-1.5 w-full'
            : 'w-full grid grid-cols-2 md:grid-cols-4 gap-2 min-w-0'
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
          className={`${baseButtonClass} ${busyCard === 'facebook' ? 'opacity-70' : ''}`}
          title="مشاركة على فيسبوك وتنزيل البطاقة (1200×630)"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
            aria-hidden="true"
          >
            <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
          </svg>
          <span className="truncate">
            {busyCard === 'facebook' ? 'جاري التجهيز...' : 'مشاركة على فيسبوك'}
          </span>
        </a>

        <button
          type="button"
          onClick={handleInstagramShareClick}
          disabled={busyCard !== null}
          className={`${baseButtonClass} disabled:opacity-60`}
          title="مشاركة إنستغرام — نسخ النص وتحميل الصورة (1080×1080)"
        >
          <Instagram className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {busyCard === 'instagram' ? 'جاري التجهيز...' : 'مشاركة إنستغرام'}
          </span>
        </button>

        <a
          href={linkedInSharerUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkedInShareClick}
          className={`${baseButtonClass} ${busyCard === 'linkedin' ? 'opacity-70' : ''}`}
          title="مشاركة لينكدإن — نسخ النص وتنزيل البطاقة (1200×630)"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
            aria-hidden="true"
          >
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.45 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.03 13.05 12.7 13.15 12.46C13.42 11.79 14.03 11.1 15.07 11.1C16.41 11.1 17.06 12.12 17.06 13.62V19.5H20.44V13.02Z" />
          </svg>
          <span className="truncate">
            {busyCard === 'linkedin' ? 'جاري التجهيز...' : 'مشاركة لينكدإن'}
          </span>
        </a>
      </div>

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className={
            compact
              ? `inline-flex items-start gap-1.5 text-[11px] font-semibold leading-5 ${
                  statusTone === 'warning' ? 'text-[#F59E0B]' : 'text-[#E5A93C]'
                }`
              : `inline-flex items-start gap-1.5 text-xs font-semibold leading-5 ${
                  statusTone === 'warning' ? 'text-[#F59E0B]' : 'text-[#E5A93C]'
                }`
          }
        >
          {statusTone === 'warning' ? (
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{statusMessage}</span>
        </div>
      )}

      {fallbackCopyText && (
        <div className="bg-[#16181D] border border-[rgba(218,165,58,0.28)] rounded-lg p-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#B8BDC7]">
            <span>النص الجاهز للصق اليدوي:</span>
            <button
              type="button"
              onClick={() => setFallbackCopyText(null)}
              aria-label="إغلاق"
              className="text-[#B8BDC7] hover:text-[#F3F4F6] p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <textarea
            readOnly
            rows={4}
            value={fallbackCopyText}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-md bg-[#111318] border border-[rgba(218,165,58,0.2)] p-2 text-xs text-[#F3F4F6] leading-6 resize-none focus:outline-none focus:border-[#E5A93C]"
          />
        </div>
      )}
    </div>
  );
}
