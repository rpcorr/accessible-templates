import type { GalleryImage } from '../PhotoGalleryTypes';

export interface JustifiedRow {
  images: GalleryImage[];
  height: number;
}

export function getImageAspectRatio(
  image: GalleryImage,
  imageDimensions: Record<string, { width: number; height: number }>,
): number {
  const naturalDimensions = imageDimensions[image.src];

  const width = image.width ?? naturalDimensions?.width;
  const height = image.height ?? naturalDimensions?.height;

  return width && height && height > 0 ? width / height : 4 / 3;
}

export function calculateJustifiedRows(
  images: GalleryImage[],
  containerWidth: number,
  targetHeight: number,
  gap: number,
  imageDimensions: Record<string, { width: number; height: number }>,
): JustifiedRow[] {
  if (containerWidth <= 0 || images.length === 0) {
    return [];
  }

  const rows: JustifiedRow[] = [];
  let currentRow: GalleryImage[] = [];
  let currentAspectRatio = 0;

  images.forEach((image) => {
    const aspectRatio = getImageAspectRatio(image, imageDimensions);

    currentRow.push(image);
    currentAspectRatio += aspectRatio;

    const rowWidth =
      currentAspectRatio * targetHeight + (currentRow.length - 1) * gap;

    if (rowWidth >= containerWidth) {
      const rowHeight =
        (containerWidth - (currentRow.length - 1) * gap) / currentAspectRatio;

      rows.push({
        images: currentRow,
        height: rowHeight,
      });

      currentRow = [];
      currentAspectRatio = 0;
    }
  });

  // Keep the final incomplete row left-aligned.
  if (currentRow.length > 0) {
    rows.push({
      images: currentRow,
      height: targetHeight,
    });
  }

  return rows;
}
