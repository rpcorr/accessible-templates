import type { PhotoGalleryProps } from '../components/DataDisplay/PhotoGallery/PhotoGalleryTypes';

export const mosaicDirectionOptions: {
  value: NonNullable<PhotoGalleryProps['mosaicDirection']>;
  label: string;
  description: string;
}[] = [
  {
    value: 'top-to-bottom',
    label: 'Top to Bottom',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, progressing row by row from the top to the bottom.',
  },
  {
    value: 'bottom-to-top',
    label: 'Bottom to Top',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, progressing row by row from the bottom to the top.',
  },
  {
    value: 'left-to-right',
    label: 'Left to Right',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, progressing column by column from the left to the right.',
  },
  {
    value: 'right-to-left',
    label: 'Right to Left',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, progressing column by column from the right to the left.',
  },
  {
    value: 'random',
    label: 'Random',
    description:
      'Reveal the incoming photograph through fading mosaic tiles in a randomized sequence.',
  },
  {
    value: 'diagonal-top-left-to-bottom-right',
    label: 'Diagonal: Top Left to Bottom Right',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, sweeping diagonally from the top-left corner to the bottom-right corner.',
  },
  {
    value: 'diagonal-top-right-to-bottom-left',
    label: 'Diagonal: Top Right to Bottom Left',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, sweeping diagonally from the top-right corner to the bottom-left corner.',
  },
  {
    value: 'diagonal-bottom-left-to-top-right',
    label: 'Diagonal: Bottom Left to Top Right',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, sweeping diagonally from the bottom-left corner to the top-right corner.',
  },
  {
    value: 'diagonal-bottom-right-to-top-left',
    label: 'Diagonal: Bottom Right to Top Left',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, sweeping diagonally from the bottom-right corner to the top-left corner.',
  },
  {
    value: 'center-to-corners',
    label: 'Centre to Corners',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, expanding outward from the centre toward all four corners.',
  },
  {
    value: 'corners-to-center',
    label: 'Corners to Centre',
    description:
      'Reveal the incoming photograph through fading mosaic tiles, moving inward from all four corners toward the centre.',
  },
];
