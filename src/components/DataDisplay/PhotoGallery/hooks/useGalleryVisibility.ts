import { useEffect, useState } from 'react';

import type { GalleryImage, GalleryLayout } from '../PhotoGalleryTypes';

interface UseGalleryVisibilityOptions {
  galleryRef: React.RefObject<HTMLDivElement | null>;
  animateOnView: boolean;
  staggerAnimation: boolean;
  filteredImages: GalleryImage[];
  layout: GalleryLayout;
  containerWidth: number;
  imageDimensions: Record<string, { width: number; height: number }>;
}

interface GalleryVisibility {
  visibleImages: Set<string>;
}

export function useGalleryVisibility({
  galleryRef,
  animateOnView,
  staggerAnimation,
  filteredImages,
  layout,
  containerWidth,
  imageDimensions,
}: UseGalleryVisibilityOptions): GalleryVisibility {
  const [visibleImages, setVisibleImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!animateOnView && !staggerAnimation) return;

    const container = galleryRef.current;

    if (!container) return;

    const galleryItems = container.querySelectorAll<HTMLElement>(
      '[data-gallery-image]',
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imageId = entry.target.getAttribute('data-gallery-image');

            if (imageId) {
              setVisibleImages((previousImages) => {
                const updatedImages = new Set(previousImages);
                updatedImages.add(imageId);
                return updatedImages;
              });
            }

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    galleryItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [
    animateOnView,
    staggerAnimation,
    filteredImages,
    layout,
    containerWidth,
    imageDimensions,
    galleryRef,
  ]);

  return { visibleImages };
}
