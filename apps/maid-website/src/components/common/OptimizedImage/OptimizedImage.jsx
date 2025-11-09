import React from 'react';

// Optimized Image Component with WebP support
const OptimizedImage = ({
  src,
  webpSrc,
  avifSrc,
  alt,
  className,
  fetchPriority,
  loading = 'lazy',
  width,
  height,
  ...props
}) => {
  return (
    <picture>
      {/* AVIF format - best compression (if available) */}
      {avifSrc && <source srcSet={avifSrc} type="image/avif" />}

      {/* WebP format - good compression and wide support */}
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}

      {/* Fallback to original format */}
      <img
        src={src}
        alt={alt}
        className={className}
        fetchPriority={fetchPriority}
        loading={loading}
        width={width}
        height={height}
        {...props}
      />
    </picture>
  );
};

export default OptimizedImage;
