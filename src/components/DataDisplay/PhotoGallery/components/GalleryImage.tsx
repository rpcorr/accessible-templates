import type { MouseEvent, SyntheticEvent } from 'react';

import type { GalleryImage as GalleryImageType } from '../PhotoGalleryTypes';

import styles from '../PhotoGallery.module.css';

interface GalleryImageProps {
  image: GalleryImageType;
  enableLightbox: boolean;
  showCaptions: boolean;
  revealCaption: boolean;
  showOverlay: boolean;
  onImageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  onImageLoad: (
    image: GalleryImageType,
    event: SyntheticEvent<HTMLImageElement>,
  ) => void;
}

export function GalleryImage({
  image,
  enableLightbox,
  showCaptions,
  revealCaption,
  showOverlay,
  onImageClick,
  onImageLoad,
}: GalleryImageProps) {
  return (
    <>
      {enableLightbox ? (
        <button
          type="button"
          className={styles.imageButton}
          onClick={onImageClick}
          aria-label={`Enlarge image: ${image.alt}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            onLoad={(event) => onImageLoad(image, event)}
          />
        </button>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          onLoad={(event) => onImageLoad(image, event)}
        />
      )}

      {(showCaptions || revealCaption) && image.caption && (
        <figcaption>{image.caption}</figcaption>
      )}

      {showOverlay && (image.title || image.caption) && (
        <div className={styles.imageOverlay} aria-hidden="true">
          <span>{image.title || image.caption}</span>
        </div>
      )}
    </>
  );
}
