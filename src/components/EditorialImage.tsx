import { useState } from 'react';
import { Flame } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-900 text-zinc-200 p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="w-7 h-7 text-amber-500 mb-3" strokeWidth={1.5} />
        <span className="font-serif text-lg tracking-wide text-zinc-100">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
