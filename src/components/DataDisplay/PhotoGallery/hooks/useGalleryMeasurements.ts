import { useEffect, useState } from 'react';

interface UseGalleryMeasurementsOptions {
  galleryRef: React.RefObject<HTMLDivElement | null>;
}

interface GalleryMeasurements {
  containerWidth: number;
  targetHeight: number;
  galleryGap: number;
}

export function useGalleryMeasurements({
  galleryRef,
}: UseGalleryMeasurementsOptions): GalleryMeasurements {
  const [containerWidth, setContainerWidth] = useState(0);
  const [targetHeight, setTargetHeight] = useState(200);
  const [galleryGap, setGalleryGap] = useState(12);

  useEffect(() => {
    const container = galleryRef.current;

    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];

      if (entry) {
        setContainerWidth(entry.contentRect.width);

        const gap = parseFloat(getComputedStyle(container).columnGap);

        setGalleryGap(Number.isFinite(gap) ? gap : 12);

        const gallery = container.parentElement;

        if (gallery) {
          const height = getComputedStyle(gallery)
            .getPropertyValue('--gallery-target-height')
            .trim();

          setTargetHeight(parseFloat(height) || 200);
        }
      }
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, [galleryRef]);

  return {
    containerWidth,
    targetHeight,
    galleryGap,
  };
}
