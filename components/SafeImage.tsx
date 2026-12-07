'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  fallbackBgClassName?: string;
}

export function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  className = 'object-cover',
  fallbackBgClassName = 'bg-light-surface-container-low text-light-on-surface-variant',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${
          fill ? 'absolute inset-0' : 'w-full h-full'
        } ${fallbackBgClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 opacity-60" aria-hidden="true" />
        <span className="font-label text-label-md opacity-80 max-w-[200px] truncate">
          {alt}
        </span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes || '(max-width: 768px) 100vw, 50vw'}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 140}
      height={height || 56}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
