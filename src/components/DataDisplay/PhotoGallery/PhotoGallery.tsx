import { useEffect, useMemo, useRef, useState } from 'react';

import type { GalleryImage, PhotoGalleryProps } from './PhotoGalleryTypes';

import styles from './PhotoGallery.module.css';
import { AccessibleModal } from '../../OverlaysMenus/Modal';

interface JustifiedRow {
  images: GalleryImage[];
  height: number;
}

function getImageAspectRatio(
  image: GalleryImage,
  imageDimensions: Record<string, { width: number; height: number }>,
): number {
  const naturalDimensions = imageDimensions[image.src];

  const width = image.width ?? naturalDimensions?.width;
  const height = image.height ?? naturalDimensions?.height;
  return width && height && height > 0 ? width / height : 4 / 3;
}

function calculateJustifiedRows(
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

export function PhotoGallery({
  title,
  images,
  layout = 'grid',
  columns = 3,
  showCaptions = false,
  revealCaption = false,
  enableCategoryFilter = false,
  animateFilterChanges = false,
  enableLightbox = false,
  hoverZoom = false,
  hoverLift = false,
  animateOnView = false,
  staggerAnimation = false,
  showOverlay = false,
}: PhotoGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [visibleImages, setVisibleImages] = useState<Set<string>>(new Set());

  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [targetHeight, setTargetHeight] = useState(200);
  const [galleryGap, setGalleryGap] = useState(12);
  const [imageDimensions, setImageDimensions] = useState<
    Record<string, { width: number; height: number }>
  >({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [pendingCategory, setPendingCategory] = useState<
    string | null | undefined
  >(undefined);
  const [isFilterFadingOut, setIsFilterFadingOut] = useState(false);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          images
            .map((image) => image.category)
            .filter((category): category is string => Boolean(category)),
        ),
      ).sort((a, b) => a.localeCompare(b)),
    [images],
  );

  const filteredImages = useMemo(
    () =>
      selectedCategory === null
        ? images
        : images.filter((image) => image.category === selectedCategory),
    [images, selectedCategory],
  );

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
  }, []);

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
  ]);

  const justifiedRows = useMemo(() => {
    if (layout !== 'justified' || containerWidth <= 0) {
      return [];
    }

    return calculateJustifiedRows(
      filteredImages,
      containerWidth,
      targetHeight,
      galleryGap,
      imageDimensions,
    );
  }, [
    layout,
    filteredImages,
    containerWidth,
    targetHeight,
    galleryGap,
    imageDimensions,
  ]);

  function closeLightbox() {
    setSelectedImage(null);
  }

  function handleCategoryChange(category: string | null) {
    if (category === selectedCategory || pendingCategory !== undefined) {
      return;
    }

    setPendingCategory(category);
    setIsFilterFadingOut(true);
  }

  function handleGalleryTransitionEnd(
    event: React.TransitionEvent<HTMLDivElement>,
  ) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'opacity' ||
      !isFilterFadingOut ||
      pendingCategory === undefined
    ) {
      return;
    }

    setSelectedCategory(pendingCategory);
    setPendingCategory(undefined);
    setIsFilterFadingOut(false);
  }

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

  function renderJustifiedRows() {
    return justifiedRows.map((row, rowIndex) => (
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
              {enableLightbox ? (
                <button
                  type="button"
                  className={styles.imageButton}
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelectedImage(image);
                  }}
                  aria-label={`Enlarge image: ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    onLoad={(event) => handleImageLoad(image, event)}
                  />
                </button>
              ) : (
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  onLoad={(event) => handleImageLoad(image, event)}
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
            </figure>
          );
        })}
      </div>
    ));
  }

  return (
    <section className={styles.gallery} aria-label={title}>
      <h2 className={styles.galleryTitle}>{title}</h2>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {selectedCategory === null ? 'All' : selectedCategory} selected.{' '}
        {filteredImages.length}{' '}
        {filteredImages.length === 1 ? 'image' : 'images'} displayed.
      </p>

      {enableCategoryFilter && categories.length > 0 && (
        <div
          className={styles.categoryFilters}
          role="group"
          aria-label="Filter images by category"
        >
          <button
            type="button"
            className={styles.categoryFilter}
            aria-pressed={selectedCategory === null}
            onClick={() => handleCategoryChange(null)}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={styles.categoryFilter}
              aria-pressed={selectedCategory === category}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {filteredImages.length === 0 ? (
        <p role="status">
          {images.length === 0
            ? 'No images available.'
            : 'No images found in this category.'}
        </p>
      ) : (
        <div
          ref={galleryRef}
          onTransitionEnd={handleGalleryTransitionEnd}
          data-filter-fading-out={isFilterFadingOut || undefined}
          className={`${styles.galleryGrid} 
          ${styles[layout]} 
          ${hoverZoom ? styles.hoverZoom : ''} 
          ${hoverLift ? styles.hoverLift : ''} 
          ${revealCaption ? styles.revealCaption : ''}
          ${animateFilterChanges ? styles.filterAnimation : ''}`}
          style={{ '--gallery-columns': columns } as React.CSSProperties}
        >
          {layout === 'justified'
            ? renderJustifiedRows()
            : filteredImages.map((image, index) => {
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
                    {enableLightbox ? (
                      <button
                        type="button"
                        className={styles.imageButton}
                        onClick={(event) => {
                          triggerRef.current = event.currentTarget;
                          setSelectedImage(image);
                        }}
                        aria-label={`Enlarge image: ${image.alt}`}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          onLoad={(event) => handleImageLoad(image, event)}
                        />
                      </button>
                    ) : (
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        onLoad={(event) => handleImageLoad(image, event)}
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
                  </figure>
                );
              })}
        </div>
      )}

      {enableLightbox && (
        <AccessibleModal
          isOpen={!!selectedImage}
          onClose={closeLightbox}
          title={selectedImage?.title || selectedImage?.alt || 'Image preview'}
          triggerRef={triggerRef}
        >
          {selectedImage && (
            <div className={styles.lightboxContent}>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className={styles.lightboxImage}
              />

              {selectedImage.caption && <p>{selectedImage.caption}</p>}
            </div>
          )}
        </AccessibleModal>
      )}
    </section>
  );
}
