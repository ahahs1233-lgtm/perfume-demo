import { useState } from 'react';
import { getPexelsUrl } from '../data/perfumes';

interface OudPhotoProps {
  photoId: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  overlayClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function OudPhoto({
  photoId,
  alt,
  className = '',
  imgClassName = '',
  overlayClassName = 'bg-gradient-to-t from-[#21271B]/90 via-[#2B3223]/30 to-transparent',
  loading = 'lazy',
}: OudPhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#363E2C] ${className}`}
    >
      {!hasError ? (
        <img
          src={getPexelsUrl(photoId)}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="h-full w-full bg-gradient-to-br from-[#363E2C] via-[#2B3223] to-[#21271B] flex items-center justify-center p-4 text-center"
        >
          <span className="text-xs font-medium text-[#B9B197]">{alt}</span>
        </div>
      )}
      {overlayClassName && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${overlayClassName}`}
        />
      )}
    </div>
  );
}
