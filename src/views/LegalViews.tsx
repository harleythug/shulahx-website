import { ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../siteConfig';

interface LegalViewProps {
  onNavigate: (path: string) => void;
}

function LegalSwitcher({
  active,
  onNavigate,
}: {
  active: 'privacy' | 'terms' | 'transparency';
  onNavigate: (path: string) => void;
}) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const links: Array<{ id: 'privacy' | 'terms' | 'transparency'; label: string; path: string }> = [
    { id: 'privacy', label: 'سياسة الخصوصية', path: '/privacy' },
    { id: 'terms', label: 'الشروط والأحكام', path: '/terms' },
    { id: 'transparency', label: 'الشفافية وبيان الهوية', path: '/transparency' },
  ];

  return (
    <nav
      aria-label="صفحات السياسات والشفافية"
      className="flex flex-wrap items-center gap-1.5 p-1 bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-lg w-fit"
    >
      {links.map((item) => (
        <a
          key={item.id}
          href={item.path}
          onClick={(e) => handleLink(e, item.path)}
          className={`px-3.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
            active === item.id
              ? 'font-bold bg-[#E5A93C] text-[#16181D]'
              : 'font-medium text-[#B8BDC7] hover:text-[#F3F4F6]'
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function PrivacyView({ onNavigate }: LegalViewProps) {
  return (
    <article className="max-w-3xl mx-auto pt-10 sm:pt-14 space-y-10">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8BDC7]">
          <span className="text-[#E5A93C] font-semibold">سياسة الخصوصية</span>
          <span aria-hidden="true">·</span>
          <span>آخر تحديث: {SITE_INFO.lastUpdated}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          سياسة الخصوصية
        </h1>

        <p className="text-base text-[#B8BDC7] leading-8">
          تحترم إدارة موقع «{SITE_INFO.brandName}» ({SITE_INFO.domain}) خصوصية
          الزوار بالكامل. توضّح هذه الصفحة بكل شفافية كيفية التعامل مع التصفح،
          المراسلات، ملفات تعريف الارتباط، وإعلانات Google AdSense.
        </p>
      </header>

      <LegalSwitcher active="privacy" onNavigate={onNavigate} />

      <div className="space-y-9 text-base text-[#F3F4F6] leading-9">
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            01. البيانات التي لا نجمعها
          </h2>
          <p>
            يعمل «{SITE_INFO.brandName}» كموقع شخصي ثابت ومباشر؛ لذلك لا يتطلب
            إنشاء حسابات مستخدمين، ولا يجمع بيانات بطاقات بنكية أو معلومات دفع،
            ولا يحتفظ بقواعد بيانات تجارية لبيانات الزوار.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            02. إعلانات Google AdSense وملفات تعريف الارتباط
          </h2>
          <p>
            يستخدم الموقع خدمة <strong>Google AdSense</strong> لعرض الإعلانات
            والمساهمة في تكاليف التشغيل والاستضافة. تستخدم Google بصفتها مورداً
            خارجياً ملفات تعريف الارتباط (Cookies) لعرض الإعلانات بناءً على
            زيارات المستخدم السابقة لهذا الموقع أو لمواقع أخرى على الإنترنت.
          </p>
          <p>
            يمكنك في أي وقت إدارة تفضيلات الإعلانات أو تعطيل الإعلانات المخصّصة
            مباشرة عبر صفحة{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E5A93C] font-semibold hover:underline"
            >
              <span>إعدادات إعلانات Google</span>
              <span className="font-mono text-xs" dir="ltr">
                (adssettings.google.com)
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            ، كما يمكنك التحكم بملفات تعريف الارتباط أو حذفها من إعدادات متصفحك.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            03. المراسلات المباشرة والتواصل
          </h2>
          <p>
            عند تواصلك طوعاً عبر البريد الإلكتروني{' '}
            <a
              href={`mailto:${SITE_INFO.email}`}
              dir="ltr"
              className="font-mono text-sm text-[#E5A93C] hover:underline inline-block"
            >
              {SITE_INFO.email}
            </a>{' '}
            أو عبر الهاتف وواتساب{' '}
            <a
              href={`tel:${SITE_INFO.phoneTel}`}
              dir="ltr"
              className="font-mono text-sm tabular-nums text-[#E5A93C] hover:underline inline-block"
            >
              {SITE_INFO.phoneDisplay}
            </a>
            ، تُستخدم معلومات رسالتك للرد على استفسارك فقط، ولا يتم بيعها أو
            مشاركتها مع أي أطراف تسويقية خارجية.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            04. الروابط الخارجية والمشاريع المنفصلة
          </h2>
          <p>
            قد يحتوي الموقع على روابط خارجية مثل المشروع المستقل{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E5A93C] hover:underline inline-block"
            >
              {SITE_INFO.separateProject.name} (
              <span className="font-mono text-sm" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              )
            </a>
            ، ولكل موقع خارجي سياسته الخاصة والمستقلة للخصوصية.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            05. حقوق الزائر وطلبات الاستفسار
          </h2>
          <p>
            يحق لك في أي وقت الاستفسار عن أي مراسلة أو طلب حذفها بالتواصل
            المباشر على{' '}
            <a
              href={`mailto:${SITE_INFO.email}`}
              dir="ltr"
              className="font-mono text-sm text-[#E5A93C] hover:underline inline-block"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}

export function TermsView({ onNavigate }: LegalViewProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="max-w-3xl mx-auto pt-10 sm:pt-14 space-y-10">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8BDC7]">
          <span className="text-[#E5A93C] font-semibold">الشروط والأحكام</span>
          <span aria-hidden="true">·</span>
          <span>آخر تحديث: {SITE_INFO.lastUpdated}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          الشروط والأحكام
        </h1>

        <p className="text-base text-[#B8BDC7] leading-8">
          بتصفحك لموقع «{SITE_INFO.brandName}» ({SITE_INFO.domain})، فإنك تقرّ
          بفهمك وموافقتك على الضوابط البسيطة التالية لاستخدام الموقع الشخصي.
        </p>
      </header>

      <LegalSwitcher active="terms" onNavigate={onNavigate} />

      <div className="space-y-9 text-base text-[#F3F4F6] leading-9">
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            01. طبيعة الموقع
          </h2>
          <p>
            «{SITE_INFO.brandName}» موقع شخصي تعريفي وتوثيقي يُدار ضمن إطار العمل
            الحر المستقل (وثيقة عمل حر) من الدمام في المملكة العربية السعودية
            بدون سجل تجاري، ولا يمثّل متجراً إلكترونياً أو منصة بيع مباشر.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            02. الملكية الفكرية
          </h2>
          <p>
            جميع النصوص والمقالات والقصص المنشورة ضمن نطاق{' '}
            <span className="font-mono text-sm text-[#E5A93C]" dir="ltr">
              {SITE_INFO.domain}
            </span>{' '}
            خاصة بموقع «{SITE_INFO.brandName}». يجوز الاقتباس المختصر لأغراض غير
            تجارية مع الإشارة الواضحة إلى المصدر.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            03. الروابط الخارجية وحدود المسؤولية
          </h2>
          <p>
            يُقدّم المحتوى والمقالات العملية لأغراض الفائدة العامة والتوثيق
            الشخصي، ويبقى التطبيق الفعلي لأي إرشادات (بما فيها إرشادات التجهيز
            والسلامة البحرية) على مسؤولية القارئ التقديرية والالتزام بالأنظمة
            المحلية. كما تخضع المواقع الخارجية مثل{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E5A93C] hover:underline inline-block"
            >
              {SITE_INFO.separateProject.name} (
              <span className="font-mono text-sm" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              )
            </a>{' '}
            لشروطها المستقلة.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-[rgba(218,165,58,0.2)]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#E5A93C]">
            04. التواصل والاختصاص
          </h2>
          <p>
            تخضع هذه الشروط للأنظمة المعمول بها في المملكة العربية السعودية.
            ولأي استفسار يمكنك زيارة صفحة{' '}
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="text-[#E5A93C] font-semibold hover:underline"
            >
              اتصل بنا
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
