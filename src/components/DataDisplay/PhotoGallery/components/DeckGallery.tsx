import type { AnimationEvent, MouseEvent, SyntheticEvent } from 'react';

import type { GalleryImage as GalleryImageType } from '../PhotoGalleryTypes';

import { DeckControls } from './DeckControls';
import { GalleryImage as GalleryImageComponent } from './GalleryImage';

import styles from '../PhotoGallery.module.css';

interface DeckGalleryProps {
  images: GalleryImageType[];
  deckIndex: number;
  isDeckAnimating: boolean;
  deckDirection: 'next' | 'previous';
  enableLightbox: boolean;
  showCaptions: boolean;
  revealCaption: boolean;
  deckMode: 'manual' | 'automatic';
  isDeckPlaying: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onTogglePlayback: () => void;
  onAnimationEnd: (event: AnimationEvent<HTMLElement>) => void;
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

export function DeckGallery({
  images,
  deckIndex,
  isDeckAnimating,
  deckDirection,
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
}: DeckGalleryProps) {
  const visibleCards =
    images.length <= 3
      ? Array.from(
          { length: images.length },
          (_, index) => images[(deckIndex + index) % images.length],
        )
      : [
          images[deckIndex],
          images[(deckIndex + 1) % images.length],
          images[(deckIndex - 1 + images.length) % images.length],
        ];

  const currentImage = images[deckIndex];

  return (
    <div
      className={styles.deck}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocusCapture={onFocusCapture}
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
              onAnimationEnd={shouldAnimate ? onAnimationEnd : undefined}
              aria-hidden={index !== 0}
            >
              <GalleryImageComponent
                image={index === 0 ? image : { ...image, alt: '' }}
                enableLightbox={index === 0 && enableLightbox}
                showCaptions={index === 0 && showCaptions}
                revealCaption={index === 0 && revealCaption}
                showOverlay={false}
                onImageClick={
                  index === 0
                    ? (event) => onImageClick(image, event)
                    : undefined
                }
                onImageLoad={onImageLoad}
              />
            </figure>
          );
        })}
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
        {currentImage.alt}, image {deckIndex + 1} of {images.length}.
      </p>
    </div>
  );
}
