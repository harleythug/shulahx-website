import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO } from '../siteConfig';

export function ContactView() {
  const [sender, setSender] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard may be restricted in sandboxed frames
    }
  };

  const composedSubject = subject.trim() || `رسالة عبر موقع ${SITE_INFO.brandName}`;
  const composedBody = [
    sender.trim() ? `المرسل: ${sender.trim()}` : '',
    message.trim(),
  ]
    .filter(Boolean)
    .join('\n\n');

  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;

  const whatsappHref = `${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(
    [composedSubject, composedBody].filter(Boolean).join('\n\n')
  )}`;

  return (
    <div className="max-w-4xl mx-auto pt-8 sm:pt-12 space-y-12">
      <header className="space-y-4 pb-8 border-b border-zinc-200">
        <div className="text-xs font-medium text-amber-800">تواصل</div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-zinc-950 leading-tight">
          التواصل المباشر مع {SITE_INFO.brandName}
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 leading-8 max-w-2xl">
          قنوات تواصل واضحة ومباشرة للاستفسارات العامة، الملاحظات حول الموقع، أو
          مناقشة المبادرات الفردية في إطار العمل الحر.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Direct Contact Channels (5 cols) */}
        <section className="lg:col-span-5 space-y-6">
          <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {/* Email */}
            <div className="py-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500">
                  <Mail className="w-3.5 h-3.5 text-amber-800" />
                  <span>البريد الإلكتروني</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.email, 'email')}
                  className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${SITE_INFO.email}`}
                dir="ltr"
                className="block font-mono text-base font-medium text-zinc-950 hover:text-amber-800 transition-colors"
              >
                {SITE_INFO.email}
              </a>
            </div>

            {/* Phone & WhatsApp */}
            <div className="py-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500">
                  <Phone className="w-3.5 h-3.5 text-amber-800" />
                  <span>الهاتف وواتساب</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.phoneDisplay, 'phone')}
                  className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`tel:${SITE_INFO.phoneTel}`}
                dir="ltr"
                className="block font-mono tabular-nums text-base font-medium text-zinc-950 hover:text-amber-800 transition-colors"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>فتح محادثة واتساب مباشرة</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Location & Freelance Status */}
            <div className="py-5 space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500">
                <MapPin className="w-3.5 h-3.5 text-amber-800" />
                <span>الموقع والصفة النظامية</span>
              </span>
              <p className="text-sm font-medium text-zinc-950">
                {SITE_INFO.location}
              </p>
              <p className="text-xs text-zinc-600 leading-6">
                {SITE_INFO.workStatus}. هذا الموقع شخصي ومستقل ولا يمثل منشأة
                تجارية.
              </p>
            </div>
          </div>

          <div className="text-xs text-zinc-500 leading-6">
            للاستفسارات المتعلقة بمشروع{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-800 hover:underline inline-block"
            >
              {SITE_INFO.separateProject.name} (
              <span className="font-mono" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              )
            </a>{' '}
            المنفصل، يمكنك زيارة النطاق الخاص به مباشرة.
          </div>
        </section>

        {/* Static-Friendly Direct Message Composer (7 cols) */}
        <section className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-zinc-950">
              صياغة رسالة سريعة
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-600 leading-6">
              اكتب رسالتك هنا ثم اختر فتحها مباشرة في تطبيق البريد الإلكتروني أو
              واتساب دون تخزين بياناتك على أي خادم وسيط.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="contact-sender"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                الاسم أو الصفة (اختياري)
              </label>
              <input
                id="contact-sender"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="مثال: زائر مهتم أو جهة تواصل"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md focus:bg-white focus:outline-none focus:border-amber-700"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                موضوع الرسالة
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="استفسار عام أو ملاحظة حول الموقع"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md focus:bg-white focus:outline-none focus:border-amber-700"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                نص الرسالة
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب رسالتك هنا..."
                className="w-full px-3.5 py-2.5 text-sm leading-7 text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md focus:bg-white focus:outline-none focus:border-amber-700 resize-y"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-amber-800 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>إرسال عبر البريد الإلكتروني</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-zinc-900 bg-white hover:bg-zinc-100 border border-zinc-300 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
              <span>إرسال عبر واتساب</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
