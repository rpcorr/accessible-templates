import type { MutableRefObject } from 'react';

import type { GalleryImage } from '../PhotoGalleryTypes';

import styles from '../PhotoGallery.module.css';
import { AccessibleModal } from '../../../OverlaysMenus/Modal';

interface GalleryLightboxProps {
  selectedImage: GalleryImage | null;
  triggerRef: MutableRefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

export function GalleryLightbox({
  selectedImage,
  triggerRef,
  onClose,
}: GalleryLightboxProps) {
  return (
    <AccessibleModal
      isOpen={!!selectedImage}
      onClose={onClose}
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
  );
}
