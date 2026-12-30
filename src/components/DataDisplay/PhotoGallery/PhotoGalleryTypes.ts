export type GalleryLayout =
  | 'grid'
  | 'masonry'
  | 'justified'
  | 'deck'
  | 'mosaic';

export type MosaicDirection =
  | 'top-to-bottom'
  | 'bottom-to-top'
  | 'left-to-right'
  | 'right-to-left'
  | 'random';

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
  mosaicDirection?: MosaicDirection;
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
