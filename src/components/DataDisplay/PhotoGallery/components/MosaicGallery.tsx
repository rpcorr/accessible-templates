import type { AnimationEvent, MouseEvent, SyntheticEvent } from 'react';

import type { GalleryImage as GalleryImageType } from '../PhotoGalleryTypes';

import styles from '../PhotoGallery.module.css';

import { DeckControls } from './DeckControls';
import { GalleryImage as GalleryImageComponent } from './GalleryImage';

interface MosaicGalleryProps {
  images: GalleryImageType[];
  deckIndex: number;
  isDeckAnimating: boolean;
  deckDirection: 'next' | 'previous';
  mosaicTileOrder: number[];
  enableLightbox: boolean;
  showCaptions: boolean;
  revealCaption: boolean;
  deckMode: 'manual' | 'automatic';
  isDeckPlaying: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onTogglePlayback: () => void;
  onAnimationEnd: (event: AnimationEvent<HTMLSpanElement>) => void;
  onImageClick: (
    image: GalleryImageType,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  onImageLoad: (
    image: GalleryImageType,
    event: SyntheticEvent<HTMLImageElement>,
  ) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocusCapture: () => void;
}

export function MosaicGallery({
  images,
  deckIndex,
  isDeckAnimating,
  deckDirection,
  mosaicTileOrder,
  enableLightbox,
  showCaptions,
  revealCaption,
  deckMode,
  isDeckPlaying,
  onPrevious,
  onNext,
  onTogglePlayback,
  onAnimationEnd,
  onImageClick,
  onImageLoad,
  onMouseEnter,
  onMouseLeave,
  onFocusCapture,
}: MosaicGalleryProps) {
  const currentImage = images[deckIndex];

  const incomingIndex =
    deckDirection === 'next'
      ? (deckIndex + 1) % images.length
      : (deckIndex - 1 + images.length) % images.length;

  const incomingImage = images[incomingIndex];

  return (
    <div
      className={styles.mosaic}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocusCapture={onFocusCapture}
    >
      <div className={styles.mosaicStage}>
        {isDeckAnimating && incomingImage && currentImage ? (
          <>
            <img
              className={styles.mosaicImage}
              src={incomingImage.src}
              alt=""
              aria-hidden="true"
              width={incomingImage.width}
              height={incomingImage.height}
            />

            <div className={styles.mosaicOverlay} aria-hidden="true">
              {mosaicTileOrder.map((tile, tileIndex) => (
                <span
                  key={tile}
                  className={styles.mosaicTile}
                  style={
                    {
                      '--tile-delay': `${tileIndex * 8}ms`,
                      gridColumn: (tile % 12) + 1,
                      gridRow: Math.floor(tile / 12) + 1,
                      backgroundImage: `url("${currentImage.src}")`,
                      backgroundPosition: `${
                        ((tile % 12) / 11) * 100
                      }% ${(Math.floor(tile / 12) / 7) * 100}%`,
                    } as React.CSSProperties
                  }
                  onAnimationEnd={
                    tileIndex === mosaicTileOrder.length - 1
                      ? onAnimationEnd
                      : undefined
                  }
                />
              ))}
            </div>
          </>
        ) : currentImage ? (
          <figure className={styles.mosaicImage} style={{ margin: 0 }}>
            <GalleryImageComponent
              image={currentImage}
              enableLightbox={enableLightbox}
              showCaptions={showCaptions}
              revealCaption={revealCaption}
              showOverlay={false}
              onImageClick={(event) => onImageClick(currentImage, event)}
              onImageLoad={onImageLoad}
            />
          </figure>
        ) : null}
      </div>

      <DeckControls
        deckIndex={deckIndex}
        imageCount={images.length}
        isDeckAnimating={isDeckAnimating}
        deckMode={deckMode}
        isDeckPlaying={isDeckPlaying}
        onPrevious={onPrevious}
        onNext={onNext}
        onTogglePlayback={onTogglePlayback}
      />

      <p
        className={styles.srOnly}
        role="status"
        aria-live={deckMode === 'automatic' && isDeckPlaying ? 'off' : 'polite'}
        aria-atomic="true"
      >
        {currentImage?.alt}, image {deckIndex + 1} of {images.length}.
      </p>
    </div>
  );
}
