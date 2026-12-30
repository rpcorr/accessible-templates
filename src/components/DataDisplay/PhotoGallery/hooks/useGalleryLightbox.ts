import { useRef, useState } from 'react';

import type { GalleryImage } from '../PhotoGalleryTypes';

export function useGalleryLightbox() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openLightbox(image: GalleryImage, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelectedImage(image);
  }

  function closeLightbox() {
    setSelectedImage(null);
  }

  return {
    selectedImage,
    triggerRef,
    openLightbox,
    closeLightbox,
  };
}
