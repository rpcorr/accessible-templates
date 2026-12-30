import { useEffect, useState } from 'react';

import type { GalleryLayout, MosaicDirection } from '../PhotoGalleryTypes';
import { createMosaicTileOrder } from '../utils/mosaicUtils';

interface UseDeckControllerOptions {
  layout: GalleryLayout;
  deckMode: 'manual' | 'automatic';
  deckInterval: number;
  imageCount: number;
  mosaicDirection: MosaicDirection;
}

export function useDeckController({
  layout,
  deckMode,
  deckInterval,
  imageCount,
  mosaicDirection,
}: UseDeckControllerOptions) {
  const [deckIndex, setDeckIndex] = useState(0);
  const [isDeckManuallyPaused, setIsDeckManuallyPaused] = useState(false);
  const [isDeckHoverPaused, setIsDeckHoverPaused] = useState(false);
  const [isDeckFocusPaused, setIsDeckFocusPaused] = useState(false);
  const [isDeckAnimating, setIsDeckAnimating] = useState(false);
  const [mosaicTileOrder, setMosaicTileOrder] = useState<number[]>([]);
  const [deckDirection, setDeckDirection] = useState<'next' | 'previous'>(
    'next',
  );

  const isDeckPlaying =
    deckMode === 'automatic' &&
    !isDeckManuallyPaused &&
    !isDeckHoverPaused &&
    !isDeckFocusPaused;

  function handleNextDeckImage() {
    if (isDeckAnimating || imageCount <= 1) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDeckIndex((currentIndex) => (currentIndex + 1) % imageCount);
      return;
    }

    if (layout === 'mosaic') {
      setMosaicTileOrder(createMosaicTileOrder(mosaicDirection));
    }

    setDeckDirection('next');
    setIsDeckAnimating(true);
  }

  function handlePreviousDeckImage() {
    if (isDeckAnimating || imageCount <= 1) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDeckIndex(
        (currentIndex) => (currentIndex - 1 + imageCount) % imageCount,
      );
      return;
    }

    if (layout === 'mosaic') {
      setMosaicTileOrder(createMosaicTileOrder(mosaicDirection));
    }

    setDeckDirection('previous');
    setIsDeckAnimating(true);
  }

  function handleDeckAnimationEnd(event: React.AnimationEvent<HTMLElement>) {
    if (event.target !== event.currentTarget || !isDeckAnimating) return;

    if (imageCount === 0) {
      setIsDeckAnimating(false);
      return;
    }

    setDeckIndex((currentIndex) =>
      deckDirection === 'next'
        ? (currentIndex + 1) % imageCount
        : (currentIndex - 1 + imageCount) % imageCount,
    );

    setIsDeckAnimating(false);
  }

  useEffect(() => {
    if (
      (layout !== 'deck' && layout !== 'mosaic') ||
      deckMode !== 'automatic' ||
      !isDeckPlaying ||
      isDeckAnimating ||
      imageCount <= 1
    ) {
      return;
    }

    const interval = window.setInterval(
      () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setDeckIndex((currentIndex) => (currentIndex + 1) % imageCount);
        } else {
          if (layout === 'mosaic') {
            setMosaicTileOrder(createMosaicTileOrder(mosaicDirection));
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
    imageCount,
    mosaicDirection,
  ]);

  return {
    deckIndex,
    setDeckIndex,
    isDeckManuallyPaused,
    setIsDeckManuallyPaused,
    isDeckHoverPaused,
    setIsDeckHoverPaused,
    isDeckFocusPaused,
    setIsDeckFocusPaused,
    isDeckAnimating,
    setIsDeckAnimating,
    mosaicTileOrder,
    deckDirection,
    isDeckPlaying,
    handleNextDeckImage,
    handlePreviousDeckImage,
    handleDeckAnimationEnd,
  };
}
