import type { MouseEvent, SyntheticEvent } from 'react';

import type { GalleryImage as GalleryImageType } from '../PhotoGalleryTypes';
import type { JustifiedRow } from '../utils/justifiedLayout';

import { getImageAspectRatio } from '../utils/justifiedLayout';

import { GalleryImage as GalleryImageComponent } from './GalleryImage';

import styles from '../PhotoGallery.module.css';

interface JustifiedGalleryProps {
  rows: JustifiedRow[];
  filteredImages: GalleryImageType[];
  imageDimensions: Record<string, { width: number; height: number }>;
  animateOnView: boolean;
  staggerAnimation: boolean;
  visibleImages: Set<string>;
  enableLightbox: boolean;
  showCaptions: boolean;
  revealCaption: boolean;
  showOverlay: boolean;
  onImageClick: (
    image: GalleryImageType,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  onImageLoad: (
    image: GalleryImageType,
    event: SyntheticEvent<HTMLImageElement>,
  ) => void;
}

export function JustifiedGallery({
  rows,
  filteredImages,
  imageDimensions,
  animateOnView,
  staggerAnimation,
  visibleImages,
  enableLightbox,
  showCaptions,
  revealCaption,
  showOverlay,
  onImageClick,
  onImageLoad,
}: JustifiedGalleryProps) {
  return rows.map((row, rowIndex) => (
    <div key={`row-${rowIndex}`} className={styles.justifiedRow}>
      {row.images.map((image, imageIndex) => {
        const aspectRatio = getImageAspectRatio(image, imageDimensions);

        const imageWidth = aspectRatio * row.height;
        const galleryImageIndex = filteredImages.indexOf(image);
        const imageId = `image-${galleryImageIndex}`;

        return (
          <figure
            key={`${image.src}-${imageIndex}`}
            data-gallery-image={imageId}
            className={`${styles.galleryItem} ${
              animateOnView || staggerAnimation
                ? `${styles.fadeIn} ${
                    visibleImages.has(imageId) ? styles.isVisible : ''
                  }`
                : ''
            }`}
            style={{
              width: imageWidth,
              ...(staggerAnimation && {
                transitionDelay: `calc(${galleryImageIndex} * var(--motion-stagger-delay))`,
              }),
            }}
          >
            <GalleryImageComponent
              image={image}
              enableLightbox={enableLightbox}
              showCaptions={showCaptions}
              revealCaption={revealCaption}
              showOverlay={showOverlay}
              onImageClick={(event) => onImageClick(image, event)}
              onImageLoad={onImageLoad}
            />
          </figure>
        );
      })}
    </div>
  ));
}
