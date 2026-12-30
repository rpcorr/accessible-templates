import type { GalleryImage } from '../PhotoGalleryTypes';

import { GalleryImage as GalleryImageComponent } from './GalleryImage';

import styles from '../PhotoGallery.module.css';

interface GridGalleryProps {
  images: GalleryImage[];
  animateOnView: boolean;
  staggerAnimation: boolean;
  visibleImages: Set<string>;
  enableLightbox: boolean;
  showCaptions: boolean;
  revealCaption: boolean;
  showOverlay: boolean;
  onImageClick: (
    image: GalleryImage,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => void;
  onImageLoad: (
    image: GalleryImage,
    event: React.SyntheticEvent<HTMLImageElement>,
  ) => void;
}

export function GridGallery({
  images,
  animateOnView,
  staggerAnimation,
  visibleImages,
  enableLightbox,
  showCaptions,
  revealCaption,
  showOverlay,
  onImageClick,
  onImageLoad,
}: GridGalleryProps) {
  return (
    <>
      {images.map((image, index) => {
        const imageId = `image-${index}`;

        return (
          <figure
            key={image.src}
            data-gallery-image={imageId}
            className={`${styles.galleryItem} ${
              animateOnView || staggerAnimation
                ? `${styles.fadeIn} ${
                    visibleImages.has(imageId) ? styles.isVisible : ''
                  }`
                : ''
            }`}
            style={
              staggerAnimation
                ? {
                    transitionDelay: `calc(${index} * var(--motion-stagger-delay))`,
                  }
                : undefined
            }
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
    </>
  );
}
