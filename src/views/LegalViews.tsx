import { ExternalLink } from 'lucide-react';
import { SITE_INFO, type SiteView } from '../siteConfig';

interface LegalViewProps {
  onNavigate: (view: SiteView) => void;
}

function LegalSwitcher({
  active,
  onNavigate,
}: {
  active: 'privacy' | 'terms';
  onNavigate: (view: SiteView) => void;
}) {
  return (
    <nav
      aria-label="الوثائق التنظيمية"
      className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg w-fit"
    >
      <button
        type="button"
        onClick={() => onNavigate('transparency')}
        className="px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 rounded-md transition-colors whitespace-nowrap shrink-0"
      >
        الشفافية وبيان الهوية
      </button>
      <button
        type="button"
        onClick={() => onNavigate('privacy')}
        className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
          active === 'privacy'
            ? 'font-semibold bg-white text-zinc-950 shadow-xs'
            : 'font-medium text-zinc-600 hover:text-zinc-950'
        }`}
      >
        سياسة الخصوصية
      </button>
      <button
        type="button"
        onClick={() => onNavigate('terms')}
        className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
          active === 'terms'
            ? 'font-semibold bg-white text-zinc-950 shadow-xs'
            : 'font-medium text-zinc-600 hover:text-zinc-950'
        }`}
      >
        الشروط والأحكام
      </button>
    </nav>
  );
}

export function PrivacyView({ onNavigate }: LegalViewProps) {
  return (
    <article className="max-w-3xl mx-auto pt-8 sm:pt-12 space-y-10">
      <header className="space-y-4 pb-8 border-b border-zinc-200">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
          <span className="text-amber-800 font-semibold">سياسة الخصوصية</span>
          <span aria-hidden="true">·</span>
          <span>آخر تحديث: {SITE_INFO.lastUpdated}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-zinc-950 leading-tight">
          سياسة الخصوصية
        </h1>

        <p className="text-base text-zinc-600 leading-8">
          تحترم إدارة موقع «{SITE_INFO.brandName}» ({SITE_INFO.domain}) خصوصية
          الزوار بالكامل. توضّح هذه السياسة كيفية التعامل مع التصفح والمراسلات
          وملفات تعريف الارتباط وإعلانات الأطراف الثالثة بكل شفافية.
        </p>
      </header>

      <LegalSwitcher active="privacy" onNavigate={onNavigate} />

      <div className="space-y-8 text-base text-zinc-700 leading-8">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            01. البيانات التي لا نجمعها
          </h2>
          <p>
            يعمل «{SITE_INFO.brandName}» كموقع شخصي ساكن ومباشر؛ لذلك لا يطلب من
            الزوار إنشاء حسابات شخصية، ولا يجمع بيانات بطاقات بنكية أو معلومات
            مالية، ولا يحتفظ بقواعد بيانات تجارية لبيانات الزوار.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            02. التواصل المباشر والمراسلات
          </h2>
          <p>
            عند تواصلك طوعاً عبر البريد الإلكتروني{' '}
            <a
              href={`mailto:${SITE_INFO.email}`}
              dir="ltr"
              className="font-mono text-sm text-amber-800 hover:underline inline-block"
            >
              {SITE_INFO.email}
            </a>{' '}
            أو عبر الهاتف وواتساب{' '}
            <a
              href={`tel:${SITE_INFO.phoneTel}`}
              dir="ltr"
              className="font-mono text-sm tabular-nums text-amber-800 hover:underline inline-block"
            >
              {SITE_INFO.phoneDisplay}
            </a>
            ، تُستخدم معلومات رسالتك حصراً للرد على استفسارك، ولا يتم بيعها أو
            مشاركتها مع أي جهات تسويقية أو أطراف ثالثة.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            03. ملفات تعريف الارتباط وإعلانات Google AdSense
          </h2>
          <p>
            قد يستخدم الموقع خدمة <strong>Google AdSense</strong> لعرض الإعلانات.
            تستخدم Google بصفتها مورداً خارجياً ملفات تعريف الارتباط (Cookies)
            لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو لمواقع
            أخرى على الإنترنت.
          </p>
          <p>
            يمكنك في أي وقت تعطيل الإعلانات المخصّصة أو إدارة تفضيلاتك مباشرة عبر{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-800 font-medium hover:underline"
            >
              <span>إعدادات إعلانات Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            ، كما يمكنك ضبط متصفحك لرفض ملفات تعريف الارتباط أو مسحها في أي وقت.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            04. سجلات الخادم الأساسية والروابط الخارجية
          </h2>
          <p>
            قد تسجّل خوادم الاستضافة بيانات تقنية قياسية وغير مُعرِّفة شخصياً
            (مثل نوع المتصفح والوقت والصفحة المطلوبة) لأغراض الأمان واستقرار
            الأداء فقط. كما يحتوي الموقع على رابط خارجي لمشروع مستقل ومنفصل هو{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-800 hover:underline inline-block"
            >
              {SITE_INFO.separateProject.name} (
              <span className="font-mono text-sm" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              )
            </a>
            ، ولكل موقع خارجي سياسته المستقلة الخاصة بالخصوصية.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            05. حقوق الزائر وطلبات الحذف
          </h2>
          <p>
            يحق لك في أي وقت طلب توضيح أو حذف أي مراسلة أرسلتها سابقاً عبر
            التواصل معنا على البريد الإلكتروني{' '}
            <a
              href={`mailto:${SITE_INFO.email}`}
              dir="ltr"
              className="font-mono text-sm text-amber-800 hover:underline inline-block"
            >
              {SITE_INFO.email}
            </a>
            . كما نحتفظ بحق تحديث هذه السياسة عند الحاجة مع توضيح تاريخ آخر تعديل
            في أعلى الصفحة.
          </p>
        </section>
      </div>
    </article>
  );
}

export function TermsView({ onNavigate }: LegalViewProps) {
  return (
    <article className="max-w-3xl mx-auto pt-8 sm:pt-12 space-y-10">
      <header className="space-y-4 pb-8 border-b border-zinc-200">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
          <span className="text-amber-800 font-semibold">الشروط والأحكام</span>
          <span aria-hidden="true">·</span>
          <span>آخر تحديث: {SITE_INFO.lastUpdated}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-zinc-950 leading-tight">
          الشروط والأحكام
        </h1>

        <p className="text-base text-zinc-600 leading-8">
          بتصفحك لموقع «{SITE_INFO.brandName}» ({SITE_INFO.domain})، فإنك تقرّ
          بفهمك وموافقتك على هذه الشروط التنظيمية البسيطة التي تحكم استخدام
          الموقع الشخصي.
        </p>
      </header>

      <LegalSwitcher active="terms" onNavigate={onNavigate} />

      <div className="space-y-8 text-base text-zinc-700 leading-8">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            01. طبيعة الموقع ونطاق الاستخدام
          </h2>
          <p>
            يُعد «{SITE_INFO.brandName}» موقعاً شخصياً تعريفياً ومعلوماتياً يُدار
            ضمن إطار العمل الحر المستقل (وثيقة عمل حر) من الدمام في المملكة
            العربية السعودية دون سجل تجاري. الغرض من صفحات الموقع هو التعريف
            والتوثيق واستعراض المبادرات الفردية، ولا يشكّل الموقع متجراً إلكترونياً
            أو منصة بيع مباشر.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            02. حقوق الملكية الفكرية
          </h2>
          <p>
            جميع النصوص والتصاميم والعناصر التحريرية المنشورة ضمن نطاق{' '}
            <span className="font-mono text-sm text-zinc-900" dir="ltr">
              {SITE_INFO.domain}
            </span>{' '}
            مملوكة لـ «{SITE_INFO.brandName}» ما لم يُذكر خلاف ذلك. يجوز الاقتباس
            المختصر لأغراض غير تجارية مع الإشارة الواضحة إلى المصدر، ولا يجوز
            إعادة نسخ الموقع أو انتحال هويته.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            03. الروابط الخارجية والمشاريع المنفصلة
          </h2>
          <p>
            قد يتضمن الموقع روابط لصفحات خارجية أو لمشاريع مستقلة ومنفصلة مثل{' '}
            <a
              href={SITE_INFO.separateProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-800 hover:underline inline-block"
            >
              {SITE_INFO.separateProject.name} (
              <span className="font-mono text-sm" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              )
            </a>
            . يخضع استخدامك لأي نطاق خارجي لشروطه وسياساته الخاصة، ولا يتحمل هذا
            الموقع الشخصي أي التزامات تعاقدية أو تجارية ناتجة عن استخدام مواقع
            أخرى.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            04. حدود المسؤولية
          </h2>
          <p>
            يُقدّم محتوى الموقع «كما هو» لأغراض القراءة والتوثيق العام. نبذل الجهد
            لضمان دقة المعلومات المذكورة وتحديثها، مع ذلك لا نقدم ضمانات قانونية
            أو تجارية ضمنية، ويظل الاستخدام على مسؤولية الزائر التقديرية.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-zinc-200">
          <h2 className="font-serif text-2xl font-bold text-zinc-950">
            05. التحديثات والنظام الواجب التطبيق
          </h2>
          <p>
            تخضع هذه الشروط للأنظمة المعمول بها في المملكة العربية السعودية. قد
            يتم تحديث بنود هذه الصفحة عند الحاجة، ويُعد استمرارك في التصفح بعد
            التحديث موافقةً على النسخة الأحدث. لأي استفسار يرجى التواصل عبر صفحة{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-amber-800 font-medium hover:underline"
            >
              تواصل
            </button>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
