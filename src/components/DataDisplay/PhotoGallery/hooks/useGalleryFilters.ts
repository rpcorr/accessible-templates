import { useMemo, useState } from 'react';

import type { GalleryImage } from '../PhotoGalleryTypes';

interface UseGalleryFiltersOptions {
  images: GalleryImage[];
  animateFilterChanges: boolean;
}

interface ResetDeck {
  setDeckIndex: (index: number) => void;
  setIsDeckAnimating: (isAnimating: boolean) => void;
}

export function useGalleryFilters({
  images,
  animateFilterChanges,
}: UseGalleryFiltersOptions) {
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

  function handleCategoryChange(category: string | null, resetDeck: ResetDeck) {
    if (category === selectedCategory || pendingCategory !== undefined) {
      return;
    }

    resetDeck.setDeckIndex(0);
    resetDeck.setIsDeckAnimating(false);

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
    resetDeck: ResetDeck,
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
    resetDeck.setDeckIndex(0);
    resetDeck.setIsDeckAnimating(false);
    setPendingCategory(undefined);
    setIsFilterFadingOut(false);
  }

  return {
    categories,
    filteredImages,
    selectedCategory,
    isFilterFadingOut,
    handleCategoryChange,
    handleGalleryTransitionEnd,
  };
}
