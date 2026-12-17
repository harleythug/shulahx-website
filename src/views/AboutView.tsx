import { SITE_INFO } from '../siteConfig';

interface AboutViewProps {
  onNavigate: (path: string) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="max-w-3xl mx-auto pt-10 sm:pt-14 space-y-12">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">من نحن</div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          عن «{SITE_INFO.brandName}» ({SITE_INFO.domain})
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8">
          «{SITE_INFO.brandName}» موقع شخصي عربي مستقل يُدار من الدمام في المملكة
          العربية السعودية، يقوم على فكرة بسيطة وعميقة: «{SITE_INFO.motto}»،
          ويهدف لتوثيق الرحلة الشخصية ومشاركة الدروس العملية والمبادرات الرقمية
          المستقلة بهدوء وشفافية.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#E5A93C]">
          01. رسالة الموقع وهويته
        </h2>
        <p className="text-base text-[#F3F4F6] leading-9">
          أُنشئ هذا الموقع ليكون مساحة مستقلة للكتابة الواقعية والتأمل العملي في
          رحلة التعلّم وبناء المشاريع الفردية خطوة بخطوة. نؤمن بأن التجارب
          الصادقة — بما فيها التحديات والدروس الصغيرة — تمنح القارئ فائدة أعمق
          من الشعارات البراقة أو الوعود السريعة.
        </p>
      </section>

      <section className="space-y-4 pt-8 border-t border-[rgba(218,165,58,0.2)]">
        <h2 className="text-2xl font-bold text-[#E5A93C]">
          02. طبيعة الموقع والوضع النظامي
        </h2>
        <p className="text-base text-[#F3F4F6] leading-9">
          «{SITE_INFO.brandName}» موقع شخصي معلوماتي وتوثيقي بالكامل؛ يعمل ضمن
          نطاق العمل الحر المستقل في المملكة العربية السعودية بموجب{' '}
          <strong className="text-[#E5A93C] font-semibold">وثيقة عمل حر</strong>
          ، ولا يمثل شركة أو مؤسسة ولا يحمل سجلاً تجارياً، كما لا يعمل كمتجر
          إلكتروني ولا يستقبل عمليات بيع أو دفع إلكتروني داخل نطاق{' '}
          <span className="font-mono text-sm text-[#E5A93C]" dir="ltr">
            {SITE_INFO.domain}
          </span>
          .
        </p>
      </section>

      <section className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-6 sm:p-8 space-y-5">
        <h2 className="text-xl font-bold text-[#E5A93C]">
          03. ركائز العمل في «{SITE_INFO.brandName}»
        </h2>
        <dl className="space-y-5">
          <div>
            <dt className="text-sm font-semibold text-[#F3F4F6]">
              المثابرة = النجاح
            </dt>
            <dd className="mt-1 text-sm text-[#B8BDC7] leading-7">
              الاستمرار الهادئ والمنظّم في التعلم والتنفيذ هو القاعدة الأساسية
              لكل محتوى ومشروع يُبنى هنا.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[#F3F4F6]">
              الفصل الواضح بين الموقع والمشاريع
            </dt>
            <dd className="mt-1 text-sm text-[#B8BDC7] leading-7">
              يُشار إلى مشروع {SITE_INFO.separateProject.name} (
              <span className="font-mono text-xs" dir="ltr">
                {SITE_INFO.separateProject.domain}
              </span>
              ) كمشروع مستقل ومنفصل في نطاقه الفرعي الخاص.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[#F3F4F6]">
              الشفافية الكاملة مع القارئ
            </dt>
            <dd className="mt-1 text-sm text-[#B8BDC7] leading-7">
              قنوات تواصل حقيقية، سياسة خصوصية واضحة، وتوضيح صريح حول الإعلانات
              والمشاريع قيد الإعداد.
            </dd>
          </div>
        </dl>
      </section>

      <div className="pt-4 flex flex-wrap items-center gap-4">
        <a
          href="/transparency"
          onClick={(e) => handleLink(e, '/transparency')}
          className="px-5 py-2.5 text-xs font-bold text-[#16181D] bg-[#E5A93C] hover:bg-[#D4952A] rounded-md transition-colors whitespace-nowrap"
        >
          الشفافية وبيان الهوية
        </a>
        <a
          href="/contact"
          onClick={(e) => handleLink(e, '/contact')}
          className="px-5 py-2.5 text-xs font-semibold text-[#F3F4F6] bg-[#22262F] hover:border-[#E5A93C] border border-[rgba(218,165,58,0.25)] rounded-md transition-colors whitespace-nowrap"
        >
          اتصل بنا
        </a>
      </div>
    </article>
  );
}
