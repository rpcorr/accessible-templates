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

function createMosaicTileOrder(): number[] {
  const tiles = Array.from({ length: 96 }, (_, index) => index);

  for (let index = tiles.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [tiles[index], tiles[randomIndex]] = [tiles[randomIndex], tiles[index]];
  }

  return tiles;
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
  deckMode = 'manual',
  deckInterval = 5000,
}: PhotoGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [deckIndex, setDeckIndex] = useState(0);
  const [isDeckManuallyPaused, setIsDeckManuallyPaused] = useState(false);
  const [isDeckHoverPaused, setIsDeckHoverPaused] = useState(false);
  const [isDeckFocusPaused, setIsDeckFocusPaused] = useState(false);
  const [isDeckAnimating, setIsDeckAnimating] = useState(false);
  const [mosaicTileOrder, setMosaicTileOrder] = useState<number[]>([]);

  const isDeckPlaying =
    deckMode === 'automatic' &&
    !isDeckManuallyPaused &&
    !isDeckHoverPaused &&
    !isDeckFocusPaused;
  const [deckDirection, setDeckDirection] = useState<'next' | 'previous'>(
    'next',
  );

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

  function handleNextDeckImage() {
    if (isDeckAnimating || filteredImages.length <= 1) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDeckIndex(
        (currentIndex) => (currentIndex + 1) % filteredImages.length,
      );
      return;
    }

    if (layout === 'mosaic') {
      setMosaicTileOrder(createMosaicTileOrder());
    }

    setDeckDirection('next');
    setIsDeckAnimating(true);
  }

  function handlePreviousDeckImage() {
    if (isDeckAnimating || filteredImages.length <= 1) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDeckIndex(
        (currentIndex) =>
          (currentIndex - 1 + filteredImages.length) % filteredImages.length,
      );
      return;
    }

    if (layout === 'mosaic') {
      setMosaicTileOrder(createMosaicTileOrder());
    }

    setDeckDirection('previous');
    setIsDeckAnimating(true);
  }

  function handleDeckAnimationEnd(event: React.AnimationEvent<HTMLElement>) {
    if (event.target !== event.currentTarget || !isDeckAnimating) return;

    if (filteredImages.length === 0) {
      setIsDeckAnimating(false);
      return;
    }

    setDeckIndex((currentIndex) =>
      deckDirection === 'next'
        ? (currentIndex + 1) % filteredImages.length
        : (currentIndex - 1 + filteredImages.length) % filteredImages.length,
    );

    setIsDeckAnimating(false);
  }

  useEffect(() => {
    if (
      (layout !== 'deck' && layout !== 'mosaic') ||
      deckMode !== 'automatic' ||
      !isDeckPlaying ||
      isDeckAnimating ||
      filteredImages.length <= 1
    ) {
      return;
    }

    const interval = window.setInterval(
      () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setDeckIndex(
            (currentIndex) => (currentIndex + 1) % filteredImages.length,
          );
        } else {
          if (layout === 'mosaic') {
            setMosaicTileOrder(createMosaicTileOrder());
          }

          setDeckDirection('next');
          setIsDeckAnimating(true);
        }
      },
      Math.max(deckInterval, 1000),
    );

    return () => window.clearInterval(interval);
  }, [
    layout,
    deckMode,
    isDeckPlaying,
    isDeckAnimating,
    deckInterval,
    filteredImages.length,
  ]);

  function handleCategoryChange(category: string | null) {
    if (category === selectedCategory || pendingCategory !== undefined) {
      return;
    }

    setDeckIndex(0);
    setIsDeckAnimating(false);

    if (
      !animateFilterChanges ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setSelectedCategory(category);
      setPendingCategory(undefined);
      setIsFilterFadingOut(false);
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
    setDeckIndex(0);
    setIsDeckAnimating(false);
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

  function renderDeck() {
    const visibleCards =
      filteredImages.length <= 3
        ? Array.from(
            { length: filteredImages.length },
            (_, index) =>
              filteredImages[(deckIndex + index) % filteredImages.length],
          )
        : [
            filteredImages[deckIndex],
            filteredImages[(deckIndex + 1) % filteredImages.length],
            filteredImages[
              (deckIndex - 1 + filteredImages.length) % filteredImages.length
            ],
          ];

    const currentImage = filteredImages[deckIndex];

    return (
      <div
        className={styles.deck}
        onMouseEnter={() => setIsDeckHoverPaused(true)}
        onMouseLeave={() => setIsDeckHoverPaused(false)}
        onFocusCapture={() => setIsDeckFocusPaused(true)}
      >
        <div className={styles.deckStage}>
          {visibleCards.map((image, index) => {
            const shouldAnimate =
              isDeckAnimating &&
              (deckDirection === 'next'
                ? index === 0
                : index === visibleCards.length - 1);

            return (
              <figure
                key={image.src}
                style={{ '--card-index': index } as React.CSSProperties}
                className={`${styles.deckCard} ${
                  shouldAnimate
                    ? styles[
                        `deckCard${deckDirection === 'next' ? 'Next' : 'Previous'}`
                      ]
                    : ''
                }`}
                onAnimationEnd={
                  shouldAnimate ? handleDeckAnimationEnd : undefined
                }
                aria-hidden={index !== 0}
              >
                {index === 0 && enableLightbox ? (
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
                    alt={index === 0 ? image.alt : ''}
                    width={image.width}
                    height={image.height}
                    onLoad={(event) => handleImageLoad(image, event)}
                  />
                )}

                {index === 0 &&
                  (showCaptions || revealCaption) &&
                  image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            );
          })}
        </div>

        <div className={styles.deckControls}>
          <button
            type="button"
            onClick={handlePreviousDeckImage}
            disabled={filteredImages.length <= 1}
            aria-disabled={isDeckAnimating || filteredImages.length <= 1}
            aria-label="Previous image"
          >
            Previous
          </button>

          <span className={styles.deckPosition} aria-live="off">
            {deckIndex + 1} of {filteredImages.length}
          </span>

          <button
            type="button"
            onClick={handleNextDeckImage}
            disabled={filteredImages.length <= 1}
            aria-disabled={isDeckAnimating || filteredImages.length <= 1}
            aria-label="Next image"
          >
            Next
          </button>

          {deckMode === 'automatic' && (
            <button
              type="button"
              onClick={() => {
                if (isDeckPlaying) {
                  setIsDeckManuallyPaused(true);
                } else {
                  setIsDeckManuallyPaused(false);
                  setIsDeckFocusPaused(false);
                }
              }}
              aria-label={
                isDeckPlaying
                  ? 'Pause automatic slideshow'
                  : 'Play automatic slideshow'
              }
            >
              {isDeckPlaying ? 'Pause' : 'Play'}
            </button>
          )}
        </div>

        <p
          className={styles.srOnly}
          role="status"
          aria-live={
            deckMode === 'automatic' && isDeckPlaying ? 'off' : 'polite'
          }
          aria-atomic="true"
        >
          {currentImage.alt}, image {deckIndex + 1} of {filteredImages.length}.
        </p>
      </div>
    );
  }

  function renderMosaic() {
    const currentImage = filteredImages[deckIndex];

    const incomingIndex =
      deckDirection === 'next'
        ? (deckIndex + 1) % filteredImages.length
        : (deckIndex - 1 + filteredImages.length) % filteredImages.length;

    const incomingImage = filteredImages[incomingIndex];

    return (
      <div
        className={styles.mosaic}
        onMouseEnter={() => setIsDeckHoverPaused(true)}
        onMouseLeave={() => setIsDeckHoverPaused(false)}
        onFocusCapture={() => setIsDeckFocusPaused(true)}
      >
        {/* <div className={styles.mosaicStage}>
          {isDeckAnimating && incomingImage && (
            <img
              className={styles.mosaicImage}
              src={incomingImage.src}
              alt=""
              aria-hidden="true"
              width={incomingImage.width}
              height={incomingImage.height}
            />
          )}

          {currentImage && (
            <figure
              className={styles.mosaicImage}
              style={{ margin: 0 }}
              aria-hidden={false}
            >
              {enableLightbox ? (
                <button
                  type="button"
                  className={styles.imageButton}
                  onClick={(event) => {
                    if (isDeckAnimating) return;
                    triggerRef.current = event.currentTarget;
                    setSelectedImage(currentImage);
                  }}
                  aria-label={`Enlarge image: ${currentImage.alt}`}
                  disabled={isDeckAnimating}
                >
                  <img
                    className={styles.mosaicImage}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    width={currentImage.width}
                    height={currentImage.height}
                    onLoad={(event) => handleImageLoad(currentImage, event)}
                  />
                </button>
              ) : (
                <img
                  className={styles.mosaicImage}
                  src={currentImage.src}
                  alt={currentImage.alt}
                  width={currentImage.width}
                  height={currentImage.height}
                  onLoad={(event) => handleImageLoad(currentImage, event)}
                />
              )}

              {isDeckAnimating && (
                <div className={styles.mosaicOverlay}>
                  {mosaicTileOrder.map((tile, tileIndex) => (
                    <span
                      key={tile}
                      className={styles.mosaicTile}
                      style={
                        {
                          '--tile-delay': `${tileIndex * 8}ms`,
                          backgroundImage: `url("${currentImage.src}")`,
                          backgroundPosition: `${
                            ((tile % 12) / 11) * 100
                          }% ${(Math.floor(tile / 12) / 7) * 100}%`,
                        } as React.CSSProperties
                      }
                      onAnimationEnd={
                        tileIndex === mosaicTileOrder.length - 1
                          ? handleDeckAnimationEnd
                          : undefined
                      }
                    />
                  ))}
                </div>
              )}

              {(showCaptions || revealCaption) && currentImage.caption && (
                <figcaption>{currentImage.caption}</figcaption>
              )}
            </figure>
          )}
        </div> */}

        <div className={styles.mosaicStage}>
          {isDeckAnimating && incomingImage && currentImage ? (
            <>
              {/* The incoming photograph is visible underneath the mosaic. */}
              <img
                className={styles.mosaicImage}
                src={incomingImage.src}
                alt=""
                aria-hidden="true"
                width={incomingImage.width}
                height={incomingImage.height}
              />

              {/* The outgoing photograph breaks into fading tiles. */}
              <div className={styles.mosaicOverlay} aria-hidden="true">
                {mosaicTileOrder.map((tile, tileIndex) => (
                  <span
                    key={tile}
                    className={styles.mosaicTile}
                    style={
                      {
                        '--tile-delay': `${tileIndex * 8}ms`,
                        backgroundImage: `url("${currentImage.src}")`,
                        backgroundPosition: `${
                          ((tile % 12) / 11) * 100
                        }% ${(Math.floor(tile / 12) / 7) * 100}%`,
                      } as React.CSSProperties
                    }
                    onAnimationEnd={
                      tileIndex === mosaicTileOrder.length - 1
                        ? handleDeckAnimationEnd
                        : undefined
                    }
                  />
                ))}
              </div>
            </>
          ) : currentImage ? (
            <figure className={styles.mosaicImage} style={{ margin: 0 }}>
              {enableLightbox ? (
                <button
                  type="button"
                  className={styles.imageButton}
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelectedImage(currentImage);
                  }}
                  aria-label={`Enlarge image: ${currentImage.alt}`}
                >
                  <img
                    className={styles.mosaicImage}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    width={currentImage.width}
                    height={currentImage.height}
                    onLoad={(event) => handleImageLoad(currentImage, event)}
                  />
                </button>
              ) : (
                <img
                  className={styles.mosaicImage}
                  src={currentImage.src}
                  alt={currentImage.alt}
                  width={currentImage.width}
                  height={currentImage.height}
                  onLoad={(event) => handleImageLoad(currentImage, event)}
                />
              )}

              {(showCaptions || revealCaption) && currentImage.caption && (
                <figcaption>{currentImage.caption}</figcaption>
              )}
            </figure>
          ) : null}
        </div>

        <div className={styles.deckControls}>
          <button
            type="button"
            onClick={handlePreviousDeckImage}
            disabled={filteredImages.length <= 1}
            aria-disabled={isDeckAnimating || filteredImages.length <= 1}
            aria-label="Previous image"
          >
            Previous
          </button>

          <span className={styles.deckPosition} aria-live="off">
            {deckIndex + 1} of {filteredImages.length}
          </span>

          <button
            type="button"
            onClick={handleNextDeckImage}
            disabled={filteredImages.length <= 1}
            aria-disabled={isDeckAnimating || filteredImages.length <= 1}
            aria-label="Next image"
          >
            Next
          </button>

          {deckMode === 'automatic' && (
            <button
              type="button"
              onClick={() => {
                if (isDeckPlaying) {
                  setIsDeckManuallyPaused(true);
                } else {
                  setIsDeckManuallyPaused(false);
                  setIsDeckFocusPaused(false);
                }
              }}
              aria-label={
                isDeckPlaying
                  ? 'Pause automatic slideshow'
                  : 'Play automatic slideshow'
              }
            >
              {isDeckPlaying ? 'Pause' : 'Play'}
            </button>
          )}
        </div>

        <p
          className={styles.srOnly}
          role="status"
          aria-live={
            deckMode === 'automatic' && isDeckPlaying ? 'off' : 'polite'
          }
          aria-atomic="true"
        >
          {currentImage?.alt}, image {deckIndex + 1} of {filteredImages.length}.
        </p>
      </div>
    );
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
          className={`${
            layout === 'deck' || layout === 'mosaic'
              ? styles[layout]
              : styles.galleryGrid
          } ${
            layout !== 'deck' && layout !== 'mosaic' ? styles[layout] : ''
          } ${hoverZoom ? styles.hoverZoom : ''}
  ${hoverLift ? styles.hoverLift : ''}
  ${revealCaption ? styles.revealCaption : ''}
  ${animateFilterChanges ? styles.filterAnimation : ''}`}
          style={{ '--gallery-columns': columns } as React.CSSProperties}
        >
          {layout === 'deck'
            ? renderDeck()
            : layout === 'mosaic'
              ? renderMosaic()
              : layout === 'justified'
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
                                visibleImages.has(imageId)
                                  ? styles.isVisible
                                  : ''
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
                          <div
                            className={styles.imageOverlay}
                            aria-hidden="true"
                          >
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
