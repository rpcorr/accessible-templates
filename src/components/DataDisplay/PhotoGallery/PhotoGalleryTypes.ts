export type GalleryLayout =
  | 'grid'
  | 'masonry'
  | 'justified'
  | 'deck'
  | 'mosaic';

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  title?: string;
  category?: string;
  width?: number;
  height?: number;
}

export interface PhotoGalleryProps {
  title: string;
  images: GalleryImage[];
  layout?: GalleryLayout;
  columns?: 2 | 3 | 4;
  showCaptions?: boolean;
  revealCaption?: boolean;
  enableCategoryFilter?: boolean;
  enableLightbox?: boolean;
  hoverZoom?: boolean;
  hoverLift?: boolean;
  animateOnView?: boolean;
  showOverlay?: boolean;
  staggerAnimation?: boolean;
  animateFilterChanges?: boolean;
  deckMode?: 'manual' | 'automatic';
  deckInterval?: number;
}
