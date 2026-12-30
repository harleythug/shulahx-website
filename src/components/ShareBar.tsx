import { useState } from 'react';
import { Check, Link2, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../siteConfig';

interface ShareBarProps {
  title: string;
  path: string;
}

export function ShareBar({ title, path }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const baseUrl = SITE_INFO.url.replace(/\/+$/, '');
  const shareUrl = `${baseUrl}${normalizedPath}`;

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `${title}\n${shareUrl}`
  )}`;

  const xShareHref = `https://x.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(shareUrl)}`;

  const handleCopy = async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(shareUrl);
      success = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      aria-label="مشاركة الصفحة"
      className="w-full max-w-full overflow-hidden bg-[#22262F]/80 border border-[rgba(218,165,58,0.22)] rounded-xl px-3.5 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3"
    >
      <div className="w-full sm:w-auto flex flex-wrap items-center gap-2 min-w-0">
        <a
          href={whatsappShareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors max-w-full min-w-0"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          <span className="truncate">مشاركة عبر واتساب</span>
        </a>

        <a
          href={xShareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors max-w-full min-w-0"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-[#E5A93C] shrink-0"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span className="truncate">مشاركة عبر إكس</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-medium text-[#F3F4F6] bg-[#16181D] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] hover:text-[#E5A93C] rounded-lg transition-colors max-w-full min-w-0 cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          ) : (
            <Link2 className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" aria-hidden="true" />
          )}
          <span className="truncate">نسخ الرابط</span>
        </button>
      </div>

      {copied && (
        <span
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C]"
        >
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>تم نسخ الرابط</span>
        </span>
      )}
    </div>
  );
}
