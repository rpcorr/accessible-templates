export type GalleryAnimationMode = 'fade' | 'stagger';

export const galleryAnimationOptions: {
  value: GalleryAnimationMode;
  label: string;
  description: string;
}[] = [
  {
    value: 'fade',
    label: 'Fade-in on Scroll',
    description:
      'Images fade into view as they enter the viewport while scrolling. The animation respects reduced-motion preferences.',
  },
  {
    value: 'stagger',
    label: 'Staggered Entrance',
    description:
      'Images fade into view sequentially as they enter the viewport. Each image has a progressively longer delay, creating a staggered entrance effect. The animation respects reduced-motion preferences.',
  },
];
