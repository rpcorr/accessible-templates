import { useMemo } from 'react';

import type { GalleryImage, GalleryLayout } from '../PhotoGalleryTypes';

import {
  calculateJustifiedRows,
  type JustifiedRow,
} from '../utils/justifiedLayout';

interface UseJustifiedLayoutOptions {
  images: GalleryImage[];
  layout: GalleryLayout;
  containerWidth: number;
  targetHeight: number;
  galleryGap: number;
  imageDimensions: Record<string, { width: number; height: number }>;
}

export function useJustifiedLayout({
  images,
  layout,
  containerWidth,
  targetHeight,
  galleryGap,
  imageDimensions,
}: UseJustifiedLayoutOptions): JustifiedRow[] {
  return useMemo(() => {
    if (layout !== 'justified' || containerWidth <= 0) {
      return [];
    }

    return calculateJustifiedRows(
      images,
      containerWidth,
      targetHeight,
      galleryGap,
      imageDimensions,
    );
  }, [
    layout,
    images,
    containerWidth,
    targetHeight,
    galleryGap,
    imageDimensions,
  ]);
}
