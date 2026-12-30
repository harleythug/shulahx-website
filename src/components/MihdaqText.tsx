import { Fragment } from 'react';
import { SITE_INFO } from '../siteConfig';

const MIHDAQ_SPLIT_REGEX = /(مِ?حداق)/g;
const MIHDAQ_TEST_REGEX = /مِ?حداق/;

export function containsMihdaq(text: string): boolean {
  return MIHDAQ_TEST_REGEX.test(text);
}

interface MihdaqTextProps {
  text: string;
  linkClassName?: string;
}

export function MihdaqText({
  text,
  linkClassName = 'text-[#E5A93C] hover:underline',
}: MihdaqTextProps) {
  if (!MIHDAQ_TEST_REGEX.test(text)) {
    return <>{text}</>;
  }

  const parts = text.split(MIHDAQ_SPLIT_REGEX);

  return (
    <>
      {parts.map((part, idx) =>
        part === 'محداق' || part === 'مِحداق' ? (
          <a
            key={idx}
            href={SITE_INFO.separateProject.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={linkClassName}
          >
            {part}
          </a>
        ) : (
          <Fragment key={idx}>{part}</Fragment>
        )
      )}
    </>
  );
}
