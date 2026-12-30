import { useRef } from 'react';

import type { PhotoGalleryProps } from './PhotoGalleryTypes';
import { useDeckController } from './hooks/useDeckController';
import { useGalleryFilters } from './hooks/useGalleryFilters';
import { useGalleryImageDimensions } from './hooks/useGalleryImageDimensions';
import { useGalleryLightbox } from './hooks/useGalleryLightbox';
import { useGalleryMeasurements } from './hooks/useGalleryMeasurements';
import { useGalleryVisibility } from './hooks/useGalleryVisibility';
import { useJustifiedLayout } from './hooks/useJustifiedLayout';

import { GalleryLightbox } from './components/GalleryLightbox';
import { GridGallery } from './components/GridGallery';
import { JustifiedGallery } from './components/JustifiedGallery';
import { SlideshowGallery } from './components/SlideshowGallery';
import { CategoryFilter } from '../../CategoryFilter/CategoryFilter';

import styles from './PhotoGallery.module.css';

export function PhotoGallery({
  title,
  images,
  layout = 'grid',
  mosaicDirection = 'top-to-bottom',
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
  const { selectedImage, triggerRef, openLightbox, closeLightbox } =
    useGalleryLightbox();

  const galleryRef = useRef<HTMLDivElement | null>(null);

  const { containerWidth, targetHeight, galleryGap } = useGalleryMeasurements({
    galleryRef,
  });
  const { imageDimensions, handleImageLoad } = useGalleryImageDimensions();

  const {
    categories,
    filteredImages,
    selectedCategory,
    isFilterFadingOut,
    handleCategoryChange,
    handleGalleryTransitionEnd,
  } = useGalleryFilters({
    images,
    animateFilterChanges,
  });

  const {
    deckIndex,
    setDeckIndex,
    setIsDeckManuallyPaused,
    setIsDeckHoverPaused,
    setIsDeckFocusPaused,
    isDeckAnimating,
    setIsDeckAnimating,
    mosaicTileOrder,
    deckDirection,
    isDeckPlaying,
    handleNextDeckImage,
    handlePreviousDeckImage,
    handleDeckAnimationEnd,
  } = useDeckController({
    layout,
    deckMode,
    deckInterval,
    imageCount: filteredImages.length,
    mosaicDirection,
  });

  const resetDeck = {
    setDeckIndex,
    setIsDeckAnimating,
  };

  const { visibleImages } = useGalleryVisibility({
    galleryRef,
    animateOnView,
    staggerAnimation,
    filteredImages,
    layout,
    containerWidth,
    imageDimensions,
  });

  const justifiedRows = useJustifiedLayout({
    images: filteredImages,
    layout,
    containerWidth,
    targetHeight,
    galleryGap,
    imageDimensions,
  });

  return (
    <section className={styles.gallery} aria-label={title}>
      <h2 className={styles.galleryTitle}>{title}</h2>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {selectedCategory === null ? 'All' : selectedCategory} selected.{' '}
        {filteredImages.length}{' '}
        {filteredImages.length === 1 ? 'image' : 'images'} displayed.
      </p>

      {enableCategoryFilter && categories.length > 0 && (
        <CategoryFilter
          categories={categories}
          selectedCategories={
            selectedCategory === null ? [] : [selectedCategory]
          }
          onToggleCategory={(category) =>
            handleCategoryChange(
              selectedCategory === category ? null : category,
              resetDeck,
            )
          }
          onUpdateCategories={(updatedCategories) =>
            handleCategoryChange(updatedCategories[0] ?? null, resetDeck)
          }
          heading="Filter images by category"
        />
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
          onTransitionEnd={(event) =>
            handleGalleryTransitionEnd(event, resetDeck)
          }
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
          {layout === 'deck' || layout === 'mosaic' ? (
            <SlideshowGallery
              layout={layout}
              images={filteredImages}
              deckIndex={deckIndex}
              isDeckAnimating={isDeckAnimating}
              deckDirection={deckDirection}
              mosaicTileOrder={mosaicTileOrder}
              enableLightbox={enableLightbox}
              showCaptions={showCaptions}
              revealCaption={revealCaption}
              deckMode={deckMode}
              isDeckPlaying={isDeckPlaying}
              onPrevious={handlePreviousDeckImage}
              onNext={handleNextDeckImage}
              onTogglePlayback={() => {
                if (isDeckPlaying) {
                  setIsDeckManuallyPaused(true);
                } else {
                  setIsDeckManuallyPaused(false);
                  setIsDeckFocusPaused(false);
                }
              }}
              onAnimationEnd={handleDeckAnimationEnd}
              onImageClick={(image, event) => {
                openLightbox(image, event.currentTarget);
              }}
              onImageLoad={handleImageLoad}
              onMouseEnter={() => setIsDeckHoverPaused(true)}
              onMouseLeave={() => setIsDeckHoverPaused(false)}
              onFocusCapture={() => setIsDeckFocusPaused(true)}
            />
          ) : layout === 'justified' ? (
            <JustifiedGallery
              rows={justifiedRows}
              filteredImages={filteredImages}
              imageDimensions={imageDimensions}
              animateOnView={animateOnView}
              staggerAnimation={staggerAnimation}
              visibleImages={visibleImages}
              enableLightbox={enableLightbox}
              showCaptions={showCaptions}
              revealCaption={revealCaption}
              showOverlay={showOverlay}
              onImageClick={(image, event) => {
                openLightbox(image, event.currentTarget);
              }}
              onImageLoad={handleImageLoad}
            />
          ) : (
            <GridGallery
              images={filteredImages}
              animateOnView={animateOnView}
              staggerAnimation={staggerAnimation}
              visibleImages={visibleImages}
              enableLightbox={enableLightbox}
              showCaptions={showCaptions}
              revealCaption={revealCaption}
              showOverlay={showOverlay}
              onImageClick={(image, event) => {
                openLightbox(image, event.currentTarget);
              }}
              onImageLoad={handleImageLoad}
            />
          )}
        </div>
      )}

      {enableLightbox && (
        <GalleryLightbox
          selectedImage={selectedImage}
          triggerRef={triggerRef}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
}
