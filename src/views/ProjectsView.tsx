import { ExternalLink } from 'lucide-react';
import { SITE_IMAGES, SITE_INFO } from '../siteConfig';
import { IN_PROGRESS_PROJECTS } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';

interface ProjectsViewProps {
  onNavigate: (path: string) => void;
}

export function ProjectsView({ onNavigate }: ProjectsViewProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-4xl mx-auto pt-10 sm:pt-14 space-y-16">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">المشاريع</div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          المشاريع المستقلة والمبادرات قيد التطوير
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8 max-w-2xl">
          يعرض هذا القسم المشاريع المرتبطة برحلة «{SITE_INFO.brandName}» بوضوح
          تأم؛ حيث يظهر المشروع النشط برابطه المباشر، بينما تبقى الأفكار التي ما
          زالت قيد الإعداد موثّقة كنص تعريفي فقط دون روابط غير مكتملة.
        </p>
      </header>

      {/* Active Project: Mihdaq */}
      <section className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-[#071829] min-h-[240px] flex items-center justify-center">
            <EditorialImage
              src={SITE_IMAGES.mihdaqCoast}
              alt="شعار مشروع مِحداق (mihdaq.shulahx.com)"
              fallbackTitle={SITE_INFO.separateProject.name}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs text-[#E5A93C] font-semibold">
                مشروع نشط ومستقل
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#E5A93C]">
                محداق
              </h2>

              <p className="text-sm sm:text-base text-[#F3F4F6]/90 leading-8">
                «محداق» مشروع رقمي مستقل ومخصص لعالم البحر والصيد البحري، يعمل على
                نطاقه الفرعي المنفصل تماماً عن هذا الموقع الشخصي.
              </p>

              {/* Plain text only — intentionally NO store links */}
              <p className="pt-2 text-sm font-medium text-[#F3F4F6] border-t border-[rgba(218,165,58,0.18)]">
                {SITE_INFO.separateProject.mobileAppsNotice}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://mihdaq.shulahx.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#16181D] bg-[#E5A93C] hover:bg-[#D4952A] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>محداق</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Text-only Note for In-Progress Projects (NO broken buttons or empty links) */}
      <section className="space-y-6 pt-6 border-t border-[rgba(218,165,58,0.2)]">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#E5A93C]">
            قيد الإعداد والدراسة
          </div>
          <h2 className="text-2xl font-bold text-[#F3F4F6]">
            مشاريع أخرى قيد التطوير
          </h2>
          <p className="text-sm text-[#B8BDC7] leading-7">
            المبادرات التالية ما زالت في مرحلة التخطيط والتجهيز الهادئ، ولا توجد
            لها صفحات أو روابط خارجية حالياً حتى تكتمل بصورتها اللائقة:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {IN_PROGRESS_PROJECTS.map((proj) => (
            <div
              key={proj.name}
              className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] rounded-xl p-6 space-y-3"
            >
              <div className="text-xs font-medium text-[#E5A93C]">
                {proj.status}
              </div>
              <h3 className="text-lg font-bold text-[#F3F4F6]">{proj.name}</h3>
              <p className="text-sm text-[#B8BDC7] leading-7">
                {proj.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-6 border-t border-[rgba(218,165,58,0.2)] flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#B8BDC7]">
          هل لديك استفسار حول مِحداق أو اقتراح متعلق بالمشاريع القادمة؟
        </p>
        <a
          href="/contact"
          onClick={(e) => handleLink(e, '/contact')}
          className="px-4 py-2.5 text-xs font-semibold text-[#F3F4F6] bg-[#22262F] hover:border-[#E5A93C] border border-[rgba(218,165,58,0.25)] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          اتصل بنا
        </a>
      </div>
    </div>
  );
}
