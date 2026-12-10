import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'eager' | 'lazy';
  sizes?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Property Photography Slot',
  fallbackSubtitle = 'Update image path in src/config/propertyConfig.ts',
  loading = 'lazy',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1280px',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE9DD] border border-[#D8C5A5]/70 text-center p-6 ${className}`}
      >
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center border border-[#B99A62]/50 text-[#233B2D] mb-3 bg-[#F8F5EF]">
          <ImageOff className="w-4 h-4 stroke-[1.5]" />
        </div>
        <p className="font-serif text-lg text-[#233B2D] font-medium">{fallbackTitle}</p>
        <p className="text-xs text-[#52524E] mt-1 max-w-xs leading-relaxed">{fallbackSubtitle}</p>
      </div>
    );
  }

  const isOptimized = src.endsWith('_4x.jpg');
  const base = isOptimized ? src.slice(0, -'_4x.jpg'.length) : '';

  return (
    <div className={`relative overflow-hidden bg-[#EFE9DD] ${className}`}>
      {isOptimized ? (
        <picture className="block w-full h-full">
          <source
            type="image/avif"
            srcSet={`${base}_2x.avif 1028w, ${base}_4x.avif 2056w`}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={`${base}_2x.webp 1028w, ${base}_4x.webp 2056w`}
            sizes={sizes}
          />
          <img
            src={src}
            srcSet={`${base}_2x.jpg 1028w, ${base}_4x.jpg 2056w`}
            sizes={sizes}
            alt={alt}
            loading={loading}
            decoding="async"
            fetchPriority={fetchPriority}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </picture>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
