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
  const [statusTone, setStatusTone] = useState<'success' | 'warning'>('success');
  const [fallbackCopyText, setFallbackCopyText] = useState<string | null>(null);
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

  const baseButtonClass = compact
    ? 'inline-flex flex-1 items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-md transition-colors min-w-0 whitespace-nowrap cursor-pointer'
    : 'inline-flex flex-1 items-center justify-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors min-w-0 whitespace-nowrap cursor-pointer';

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
            ? 'flex flex-wrap items-center gap-1.5 w-full'
            : 'w-full flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 min-w-0'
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
