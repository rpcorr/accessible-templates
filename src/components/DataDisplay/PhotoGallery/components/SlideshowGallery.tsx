import type { AnimationEvent, MouseEvent, SyntheticEvent } from 'react';

import type { GalleryImage, GalleryLayout } from '../PhotoGalleryTypes';

import { DeckGallery } from './DeckGallery';
import { MosaicGallery } from './MosaicGallery';

interface SlideshowGalleryProps {
  layout: Extract<GalleryLayout, 'deck' | 'mosaic'>;
  images: GalleryImage[];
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
  onAnimationEnd: (
    event: AnimationEvent<HTMLElement> | AnimationEvent<HTMLSpanElement>,
  ) => void;
  onImageClick: (
    image: GalleryImage,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  onImageLoad: (
    image: GalleryImage,
    event: SyntheticEvent<HTMLImageElement>,
  ) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocusCapture: () => void;
}

export function SlideshowGallery({
  layout,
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
}: SlideshowGalleryProps) {
  const sharedProps = {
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
    onImageClick,
    onImageLoad,
    onMouseEnter,
    onMouseLeave,
    onFocusCapture,
  };

  if (layout === 'deck') {
    return (
      <DeckGallery
        {...sharedProps}
        onAnimationEnd={(event) => onAnimationEnd(event)}
      />
    );
  }

  return (
    <MosaicGallery
      {...sharedProps}
      mosaicTileOrder={mosaicTileOrder}
      onAnimationEnd={(event) => onAnimationEnd(event)}
    />
  );
}
