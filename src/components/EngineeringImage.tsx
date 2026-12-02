import { useState } from 'react';
import { Cog } from 'lucide-react';

interface EngineeringImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackMeta: string;
  className?: string;
}

export function EngineeringImage({
  src,
  alt,
  fallbackTitle,
  fallbackMeta,
  className = 'w-full h-full object-cover',
}: EngineeringImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] bg-surface-container-lowest flex flex-col items-center justify-center p-gutter-lg text-center relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(217, 119, 36, 0.14), transparent 55%), linear-gradient(to right, rgba(88, 95, 108, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(88, 95, 108, 0.12) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 32px 32px, 32px 32px',
        }}
      >
        <div className="w-12 h-12 bg-surface-container border border-outline flex items-center justify-center rounded-sm mb-gutter-md">
          <Cog className="w-6 h-6 text-secondary" aria-hidden="true" />
        </div>
        <span className="font-title text-title-md text-on-surface uppercase tracking-tight">
          {fallbackTitle}
        </span>
        <span className="font-mono text-label-sm text-on-surface-variant uppercase mt-1 tabular-nums">
          {fallbackMeta}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
