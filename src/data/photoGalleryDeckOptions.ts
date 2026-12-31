export type GalleryDeckMode = 'manual' | 'automatic';

export const galleryDeckOptions: {
  value: GalleryDeckMode;
  label: string;
  description: string;
}[] = [
  {
    value: 'manual',
    label: 'Manual Navigation',
    description:
      'Display photographs in a stacked deck, with the current image prominently displayed above the others. Users can move through the collection using the Previous and Next controls.',
  },
  {
    value: 'automatic',
    label: 'Automatic Slideshow',
    description:
      'Automatically advance through photographs at a configurable interval. Users can pause and resume playback using the accessible Play and Pause controls. The slideshow respects reduced-motion preferences.',
  },
];
