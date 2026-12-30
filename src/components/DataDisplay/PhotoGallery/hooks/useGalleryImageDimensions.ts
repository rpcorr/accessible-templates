import { useState } from 'react';

import type { GalleryImage } from '../PhotoGalleryTypes';

export function useGalleryImageDimensions() {
  const [imageDimensions, setImageDimensions] = useState<
    Record<string, { width: number; height: number }>
  >({});

  function handleImageLoad(
    image: GalleryImage,
    event: React.SyntheticEvent<HTMLImageElement>,
  ) {
    if (image.width && image.height) return;

    const { naturalWidth, naturalHeight } = event.currentTarget;

    if (!naturalWidth || !naturalHeight) return;

    setImageDimensions((previousDimensions) => {
      const existingDimensions = previousDimensions[image.src];

      if (
        existingDimensions?.width === naturalWidth &&
        existingDimensions?.height === naturalHeight
      ) {
        return previousDimensions;
      }

      return {
        ...previousDimensions,
        [image.src]: {
          width: naturalWidth,
          height: naturalHeight,
        },
      };
    });
  }

  return {
    imageDimensions,
    handleImageLoad,
  };
}
