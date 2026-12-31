import { useState } from 'react';
import { Flame, Globe, Home, Sparkles, Sprout } from 'lucide-react';
import { SITE_INFO } from '../siteConfig';
import {
  PROJECTS,
  type ProjectItem,
  type ProjectPlatform,
} from '../data/content';
import { MihdaqText } from '../components/MihdaqText';
import { ShareBar } from '../components/ShareBar';

interface ProjectsViewProps {
  onNavigate: (path: string) => void;
}

function ProjectLogo({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.logoImage && !imgFailed) {
    return (
      <div
        className={`w-12 h-12 rounded-full overflow-hidden border border-[rgba(218,165,58,0.35)] shrink-0 flex items-center justify-center ${
          project.logoBgClass ?? 'bg-[#16181D]'
        }`}
      >
        <img
          src={project.logoImage}
          alt={project.logoAlt ?? project.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const renderFallbackIcon = () => {
    switch (project.iconKey) {
      case 'sprout':
        return <Sprout className="w-5 h-5 text-[#E5A93C]" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-[#E5A93C]" />;
      case 'home':
        return <Home className="w-5 h-5 text-[#E5A93C]" />;
      default:
        return <Flame className="w-5 h-5 text-[#E5A93C]" />;
    }
  };

  return (
    <div
      className="w-12 h-12 rounded-full border border-[rgba(218,165,58,0.3)] bg-[#16181D] shrink-0 flex items-center justify-center"
      aria-hidden="true"
    >
      {renderFallbackIcon()}
    </div>
  );
}

function PlatformIcon({
  platform,
  className,
}: {
  platform: ProjectPlatform;
  className: string;
}) {
  if (platform === 'web') {
    return <Globe className={className} aria-hidden="true" />;
  }

  if (platform === 'android') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.463 11.463 0 00-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48A10.78 10.78 0 001 18h22a10.78 10.78 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.82 1.13-1.97 1.01-3.11-.98.04-2.16.65-2.86 1.47-.62.72-1.17 1.89-1.02 3.01 1.09.08 2.2-.55 2.87-1.37z" />
    </svg>
  );
}

const PLATFORM_LABELS: Record<ProjectPlatform, string> = {
  web: 'الويب',
  android: 'أندرويد',
  apple: 'أبل',
};

function PlatformIconSlot({
  platform,
  href,
  projectName,
}: {
  platform: ProjectPlatform;
  href?: string;
  projectName: string;
}) {
  const label = PLATFORM_LABELS[platform];

  if (href?.trim()) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${projectName} — ${label}`}
        title={`${projectName} (${label})`}
        className="inline-flex items-center justify-center text-[#E5A93C] hover:text-[#F3F4F6] transition-colors"
      >
        <PlatformIcon platform={platform} className="w-5 h-5 shrink-0" />
      </a>
    );
  }

  return (
    <span
      aria-label={`${label} — غير متوفر حالياً`}
      title={`${label} — غير متوفر حالياً`}
      className="inline-flex items-center justify-center text-[#6B7280]/70"
    >
      <PlatformIcon platform={platform} className="w-5 h-5 shrink-0" />
    </span>
  );
}

function hasActivePlatformLink(project: ProjectItem): boolean {
  return Boolean(
    project.platformLinks.web?.trim() ||
      project.platformLinks.android?.trim() ||
      project.platformLinks.apple?.trim()
  );
}

function getProjectSortRank(project: ProjectItem): number {
  const status = project.status.trim();
  if (
    status.includes('مكتمل') ||
    status.includes('منجز') ||
    hasActivePlatformLink(project)
  ) {
    return 0;
  }
  if (status.includes('تحت الإنجاز')) {
    return 1;
  }
  if (status.includes('قيد التطوير')) {
    return 2;
  }
  return 3;
}

export function ProjectsView({ onNavigate }: ProjectsViewProps) {
  const sortedProjects = PROJECTS.map((project, index) => ({
    project,
    index,
    rank: getProjectSortRank(project),
  }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((entry) => entry.project);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="w-full pt-10 sm:pt-14 space-y-12">
      <header className="space-y-4 pb-8 border-b border-[rgba(218,165,58,0.25)]">
        <div className="text-xs font-semibold text-[#E5A93C]">المشاريع</div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F3F4F6] leading-tight">
          المشاريع المستقلة والمبادرات قيد التطوير
        </h1>
        <p className="text-base sm:text-lg text-[#B8BDC7] leading-8 max-w-2xl">
          يعرض هذا القسم المشاريع المرتبطة برحلة «{SITE_INFO.brandName}» بوضوح
          تام؛ حيث تظهر المنصات الجاهزة بأيقونة ذهبية قابلة للفتح المباشر، بينما
          تبقى المنصات قيد التطوير بلون رمادي هادئ حتى تكتمل.
        </p>
      </header>

      {/* Equal-Height 4-Column Projects Grid */}
      <section
        aria-label="قائمة المشاريع"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr"
      >
        {sortedProjects.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="bg-[#22262F] border border-[rgba(218,165,58,0.25)] hover:border-[#E5A93C] rounded-xl p-5 flex flex-col justify-between gap-4 h-full transition-colors scroll-mt-24"
          >
            <div className="space-y-3">
              {/* TOP ROW (RTL): Title & Status on FAR RIGHT, Circular Logo on FAR LEFT */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 text-right">
                  <h2 className="text-base font-bold text-[#F3F4F6] leading-snug">
                    <MihdaqText
                      text={project.name}
                      linkClassName="text-[#F3F4F6] hover:text-[#E5A93C] hover:underline transition-colors"
                    />
                  </h2>
                  <p className="text-[11px] font-medium text-[#B8BDC7] mt-0.5">
                    {project.status}
                  </p>
                </div>
                <ProjectLogo project={project} />
              </div>

              <ShareBar
                compact
                section="projects"
                title={project.name}
                excerpt={project.description}
                bodyText={project.description}
                path={`/projects#${project.id}`}
                category={project.status}
                fileSlug={`project-${project.id}`}
              />

              {/* Concise 1-2 line description, no divider line, no ellipsis */}
              <p className="text-xs text-[#B8BDC7] leading-5">
                <MihdaqText text={project.description} />
              </p>
            </div>

            {/* BOTTOM ROW: Explicit LTR 3-column alignment — Apple left, Android center, Web right */}
            <div dir="ltr" className="grid grid-cols-3 items-center pt-1">
              <div className="justify-self-start">
                <PlatformIconSlot
                  platform="apple"
                  href={project.platformLinks.apple}
                  projectName={project.name}
                />
              </div>
              <div className="justify-self-center">
                <PlatformIconSlot
                  platform="android"
                  href={project.platformLinks.android}
                  projectName={project.name}
                />
              </div>
              <div className="justify-self-end">
                <PlatformIconSlot
                  platform="web"
                  href={project.platformLinks.web}
                  projectName={project.name}
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="pt-6 border-t border-[rgba(218,165,58,0.2)] flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#B8BDC7]">
          <MihdaqText text="هل لديك استفسار حول مِحداق أو اقتراح متعلق بالمشاريع القادمة؟" />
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
