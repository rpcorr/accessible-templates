export type GalleryEffect =
  | 'hoverZoom'
  | 'showOverlay'
  | 'hoverLift'
  | 'revealCaption';

export const galleryEffectOptions: {
  value: GalleryEffect;
  label: string;
  description: string;
}[] = [
  {
    value: 'hoverZoom',
    label: 'Hover Zoom',
    description:
      'Images enlarge slightly when hovered over with a mouse or focused using the keyboard. The effect respects reduced-motion preferences.',
  },
  {
    value: 'showOverlay',
    label: 'Image Overlay',
    description:
      'Display an image title or caption in a dark overlay when hovering over an image or focusing it with the keyboard.',
  },
  {
    value: 'hoverLift',
    label: 'Hover Lift',
    description:
      'Images lift slightly and display a subtle shadow when hovered or keyboard-focused.',
  },
  {
    value: 'revealCaption',
    label: 'Caption Reveal',
    description:
      'Captions slide into view over the bottom of an image when hovered or keyboard-focused. The effect respects reduced-motion preferences.',
  },
];
