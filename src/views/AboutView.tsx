import { SITE_INFO, type SiteView } from '../siteConfig';

interface AboutViewProps {
  onNavigate: (view: SiteView) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <article className="max-w-3xl mx-auto pt-8 sm:pt-12 space-y-12">
      <header className="space-y-4 pb-8 border-b border-zinc-200">
        <div className="text-xs font-medium text-amber-800">عن الموقع</div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-zinc-950 leading-tight">
          فكرة «{SITE_INFO.brandName}» ورسالته الشخصية
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 leading-8">
          «{SITE_INFO.brandName}» هو موقع شخصي عربي مستقل يُدار من الدمام في
          المملكة العربية السعودية، بُني ليكون واجهة تعريفية هادئة توثّق المسار
          الشخصي والمبادرات الرقمية الفردية بعيداً عن صخب المنصات التجارية.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-zinc-950">
          01. لماذا «شعلة المجهول»؟
        </h2>
        <p className="text-base text-zinc-700 leading-8">
          يرمز الاسم إلى الفضول المعرفي المتّقد تجاه ما لم يُكتشف بعد؛ فكل مشروع
          فردي أو فكرة رقمية تبدأ بشعلة صغيرة من التساؤل والتجربة الهادئة. يركز
          هذا الموقع على تقديم صورة واضحة ومباشرة عن هذه الرحلة، مع إتاحة الوصول
          إلى المبادرات المنفصلة والوثائق التنظيمية وقنوات التواصل في مكان واحد.
        </p>
      </section>

      <section className="space-y-4 pt-8 border-t border-zinc-200">
        <h2 className="font-serif text-2xl font-bold text-zinc-950">
          02. طبيعة الموقع وحدوده
        </h2>
        <p className="text-base text-zinc-700 leading-8">
          نحرص على توضيح طبيعة الموقع منذ الزيارة الأولى: هذا الموقع شخصي
          ومعلوماتي بالكامل. لا يمثل شركة أو مؤسسة، ولا يعمل كمتجر إلكتروني، ولا
          يوفر خدمات بيع مباشر أو بوابات دفع أو اشتراكات مدفوعة عبر نطاق{' '}
          <span className="font-mono text-sm text-zinc-900" dir="ltr">
            {SITE_INFO.domain}
          </span>
          .
        </p>
        <p className="text-base text-zinc-700 leading-8">
          يُدار العمل الفردي المرتبط بالموقع تحت مظلة العمل الحر المستقل في
          المملكة العربية السعودية بموجب <strong>وثيقة عمل حر</strong>، ولا يوجد
          له سجل تجاري.
        </p>
      </section>

      <section className="space-y-4 pt-8 border-t border-zinc-200">
        <h2 className="font-serif text-2xl font-bold text-zinc-950">
          03. القيم التي يلتزم بها الموقع
        </h2>
        <dl className="space-y-5 pt-2">
          <div>
            <dt className="text-sm font-semibold text-zinc-900">
              الوضوح والشفافية
            </dt>
            <dd className="mt-1 text-sm sm:text-base text-zinc-600 leading-7">
              الإفصاح الصريح عن طبيعة الموقع، قنوات التواصل الفعلية، والتمييز التام
              بين الموقع الشخصي والمشاريع المستقلة على النطاقات الفرعية.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-900">
              البساطة واحترام وقت الزائر
            </dt>
            <dd className="mt-1 text-sm sm:text-base text-zinc-600 leading-7">
              تصميم ثابت وسريع التصفح يركّز على القراءة المريحة والوصول المباشر
              للمعلومة دون تعقيد أو حشو غير ضروري.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-900">
              الاستقلالية الرقمية
            </dt>
            <dd className="mt-1 text-sm sm:text-base text-zinc-600 leading-7">
              الاحتفاظ بمساحة مستقلة على الويب المفتوح لا تخضع لتقلبات خوارزميات
              منصات التواصل، مع إتاحة التواصل المباشر للجميع.
            </dd>
          </div>
        </dl>
      </section>

      <div className="pt-8 border-t border-zinc-200 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate('transparency')}
          className="px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-amber-800 rounded-md transition-colors whitespace-nowrap"
        >
          قراءة بيان الشفافية والهوية
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-4 py-2.5 text-xs font-semibold text-zinc-800 bg-white hover:bg-zinc-100 border border-zinc-300 rounded-md transition-colors whitespace-nowrap"
        >
          التواصل المباشر
        </button>
      </div>
    </article>
  );
}
