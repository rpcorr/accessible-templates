# Photo Gallery

The `PhotoGallery` component provides an accessible way to display collections of photographs in grid, masonry, justified, stacked deck, or mosaic layouts. It supports configurable column counts, optional captions, caption reveal effects, category filtering, animated category filter transitions, an interactive lightbox, image hover zoom, hover lift effects, image overlays, fade-in animations when images enter the viewport, staggered entrance animations, and manual or automatic slideshow playback in the deck layout. The mosaic layout displays one photograph at a time with a configurable tile-reveal transition, supporting four directional reveal patterns and a randomized tile order.

The component is designed with WCAG 2.2 Level AA accessibility requirements in mind.

## Features

- Five layout options: grid, masonry, justified, deck, and mosaic.
- Configurable column counts.
- Optional image captions.
- Optional caption reveal effect that slides captions into view on hover and keyboard focus.
- Optional category filtering with native buttons and an All option.
- Optional fade-out and fade-in transitions when changing image categories.
- Optional lightbox for viewing larger images.
- Optional image hover zoom effect.
- Optional image hover lift effect with a subtle shadow.
- Optional image overlays displaying an image title or caption.
- Optional fade-in animations when images enter the viewport.
- Optional staggered entrance animations with sequential delays between images.
- Manual deck navigation using Previous and Next buttons.
- Optional automatic slideshow playback with a configurable interval.
- Play and Pause controls for automatic slideshow playback.
- Automatic slideshow pause on mouse hover and keyboard focus.
- Automatic playback remains paused after keyboard focus leaves the deck until the user explicitly resumes playback.
- Mosaic gallery layout displaying one photograph at a time.
- Five configurable mosaic tile-reveal options: top-to-bottom, bottom-to-top, left-to-right, right-to-left, and random.
- Top-to-bottom mosaic transition as the default direction.
- Randomized tile-reveal order, reshuffled each time the photograph changes when `mosaicDirection="random"`.
- Reduced-motion support for visual animations and transitions, including automatic deck playback without transition animations and mosaic tile transitions without animation.
- Keyboard-accessible lightbox controls.
- Automatic detection of natural image dimensions for justified layouts.
- Responsive layouts for different viewport sizes.
- Empty-state message when no images are available.

## Installation and Import

Import the component and its associated types:

```tsx
import {
  PhotoGallery,
  type GalleryImage,
  type GalleryLayout,
  type PhotoGalleryProps,
} from '@/components/DataDisplay/PhotoGallery';
```

Adjust the import path to match your project configuration.

## Basic Usage

```tsx
import {
  PhotoGallery,
  type GalleryImage,
} from '@/components/DataDisplay/PhotoGallery';

const images: GalleryImage[] = [
  {
    src: '/images/mountain.jpg',
    alt: 'Mountain landscape beneath a blue sky.',
    caption: 'Mountain landscape',
    title: 'Mountain Landscape',
    category: 'Mountains',
  },
  {
    src: '/images/forest.jpg',
    alt: 'Sunlight filtering through a green forest.',
    caption: 'Forest pathway',
    title: 'Forest Pathway',
    category: 'Forests',
  },
];

export function GalleryExample() {
  return <PhotoGallery title="Nature Photography" images={images} />;
}
```

By default, the gallery displays images in a three-column grid without captions, caption reveal, category filtering, lightbox functionality, hover zoom, hover lift, overlays, or entrance animations.

## Props

| Prop                   | Type                                                                                                                                                                                                                                                                                             | Default           | Description                                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `title`                | `string`                                                                                                                                                                                                                                                                                         | Required          | Gallery heading and accessible section label.                                                                                |
| `images`               | `GalleryImage[]`                                                                                                                                                                                                                                                                                 | Required          | Array of images to display.                                                                                                  |
| `layout`               | `'grid' \| 'masonry' \| 'justified' \| 'deck' \| 'mosaic'`                                                                                                                                                                                                                                       | `'grid'`          | Controls the gallery layout.                                                                                                 |
| `mosaicDirection`      | `'top-to-bottom' \| 'bottom-to-top' \| 'left-to-right' \| 'right-to-left' \| 'random' \| 'diagonal-top-left-to-bottom-right' \| 'diagonal-top-right-to-bottom-left' \| 'diagonal-bottom-left-to-top-right' \| 'diagonal-bottom-right-to-top-left' \| 'center-to-corners' \| 'corners-to-center'` | `'top-to-bottom'` | Controls the direction or randomized order in which mosaic tiles reveal the next photograph. Applies when `layout="mosaic"`. |
| `columns`              | `2 \| 3 \| 4`                                                                                                                                                                                                                                                                                    | `3`               | Number of columns for grid and masonry layouts.                                                                              |
| `showCaptions`         | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Displays image captions when provided.                                                                                       |
| `revealCaption`        | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Reveals image captions over the image on hover and keyboard focus.                                                           |
| `enableCategoryFilter` | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Enables category filter buttons, including an All option.                                                                    |
| `animateFilterChanges` | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Enables fade-out and fade-in transitions when changing categories. Requires `enableCategoryFilter`.                          |
| `enableLightbox`       | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Allows users to open images in a larger modal view.                                                                          |
| `hoverZoom`            | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Enables an image zoom effect on hover and keyboard focus.                                                                    |
| `hoverLift`            | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Enables an image lift effect with a subtle shadow on hover and keyboard focus.                                               |
| `showOverlay`          | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Displays an image title or caption in a visual overlay.                                                                      |
| `animateOnView`        | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Enables a fade-in animation when images enter the viewport.                                                                  |
| `staggerAnimation`     | `boolean`                                                                                                                                                                                                                                                                                        | `false`           | Enables fade-in animations with sequential delays between images.                                                            |
| `deckMode`             | `'manual' \| 'automatic'`                                                                                                                                                                                                                                                                        | `'manual'`        | Controls whether the deck uses manual navigation or automatic slideshow playback.                                            |
| `deckInterval`         | `number`                                                                                                                                                                                                                                                                                         | `5000`            | Interval between automatic slideshow advances in milliseconds. Values below 1000 are treated as 1000.                        |

## GalleryImage Interface

Each image is supplied as a `GalleryImage` object.

```tsx
export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  title?: string;
  category?: string;
  width?: number;
  height?: number;
}
```

| Property   | Type     | Required | Description                                                    |
| ---------- | -------- | -------- | -------------------------------------------------------------- |
| `src`      | `string` | Yes      | Image source URL or path.                                      |
| `alt`      | `string` | Yes      | Alternative text describing the image.                         |
| `caption`  | `string` | No       | Optional caption displayed beneath or over the image.          |
| `title`    | `string` | No       | Optional title used for the lightbox dialog and image overlay. |
| `category` | `string` | No       | Optional category used to group and filter images.             |
| `width`    | `number` | No       | Image's intrinsic width in pixels.                             |
| `height`   | `number` | No       | Image's intrinsic height in pixels.                            |

When image dimensions are not supplied, the component detects the image's natural dimensions after loading. This information is used when calculating justified layouts.

## Layout Options

### Grid

Displays images in a consistent grid with configurable columns. Images use a consistent 4:3 aspect ratio and are cropped to fit.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  layout="grid"
  columns={3}
/>
```

### Masonry

Displays images in columns while preserving their natural proportions. This layout works well for collections containing images with different dimensions.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  layout="masonry"
  columns={3}
/>
```

### Justified

Arranges images into rows with a consistent target height. Image widths are calculated from their aspect ratios to fill completed rows.

```tsx
<PhotoGallery title="Nature Photography" images={images} layout="justified" />
```

The justified layout uses supplied image dimensions when available, or natural image dimensions detected after loading.

### Deck

The deck layout displays photographs in a stacked arrangement, with the current image prominently displayed above the surrounding cards. Users can navigate through the collection using Previous and Next buttons.

```tsx
<PhotoGallery title="Nature Photography" images={images} layout="deck" />
```

By default, the deck uses manual navigation.

### Automatic Slideshow

Set `deckMode="automatic"` to enable automatic slideshow playback. The slideshow starts automatically and advances through the images at the configured interval.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  layout="deck"
  deckMode="automatic"
  deckInterval={3000}
/>
```

The `deckInterval` prop specifies the time between automatic advances in milliseconds. Its default value is 5000 milliseconds (5 seconds). Values below 1000 milliseconds are treated as 1000 milliseconds.

The slideshow includes accessible Play and Pause controls, allowing users to stop and resume automatic playback.

Automatic playback pauses when:

- The mouse pointer enters the deck.
- Keyboard focus enters the deck.

When the pointer leaves, playback can resume automatically unless the user has manually paused the slideshow.

When keyboard focus leaves, the slideshow remains paused until the user explicitly selects Play. This prevents unexpected automatic movement while users navigate the page.

The slideshow also respects the operating system's reduced-motion preference. When reduced motion is enabled, images advance without the deck transition animation.

Manual Previous and Next navigation remains available in automatic mode.

### Mosaic

The mosaic layout displays one photograph at a time within a landscape 3:2 presentation. When the displayed photograph changes, a grid of square tiles fades away in a configurable direction to reveal the next image.

The `mosaicDirection` prop controls the order in which the tiles reveal the next photograph. It supports 11 transition patterns:

| Direction                           | Transition                                                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `top-to-bottom`                     | Tiles reveal the next photograph row by row, starting at the top.                                                        |
| `bottom-to-top`                     | Tiles reveal the next photograph row by row, starting at the bottom.                                                     |
| `left-to-right`                     | Tiles reveal the next photograph column by column, starting at the left.                                                 |
| `right-to-left`                     | Tiles reveal the next photograph column by column, starting at the right.                                                |
| `random`                            | Tiles reveal the next photograph in a newly shuffled sequence.                                                           |
| `diagonal-top-left-to-bottom-right` | Tiles reveal the photograph diagonally, starting at the top-left corner and progressing towards the bottom-right corner. |
| `diagonal-top-right-to-bottom-left` | Tiles reveal the photograph diagonally, starting at the top-right corner and progressing towards the bottom-left corner. |
| `diagonal-bottom-left-to-top-right` | Tiles reveal the photograph diagonally, starting at the bottom-left corner and progressing towards the top-right corner. |
| `diagonal-bottom-right-to-top-left` | Tiles reveal the photograph diagonally, starting at the bottom-right corner and progressing towards the top-left corner. |
| `center-to-corners`                 | Tiles reveal the photograph outward from the centre towards all four corners.                                            |
| `corners-to-center`                 | Tiles reveal the photograph inward from all four corners towards the centre.                                             |

The default direction is `top-to-bottom`.

Each transition uses all 96 mosaic tiles. Random ordering is reshuffled for each transition.

```tsx
<PhotoGallery
  title="Mosaic Nature Gallery"
  images={images}
  layout="mosaic"
  mosaicDirection="bottom-to-top"
/>

<PhotoGallery
  title="Diagonal Mosaic Gallery"
  images={images}
  layout="mosaic"
  mosaicDirection="diagonal-top-left-to-bottom-right"
/>

<PhotoGallery
  title="Centre-to-Corners Mosaic Gallery"
  images={images}
  layout="mosaic"
  mosaicDirection="center-to-corners"
/>

<PhotoGallery
  title="Random Mosaic Gallery"
  images={images}
  layout="mosaic"
  mosaicDirection="random"
/>
```

## Captions

Enable captions with the `showCaptions` prop. Captions are displayed beneath images when a `caption` value is provided.

```tsx
<PhotoGallery title="Nature Photography" images={images} showCaptions />
```

Captions provide additional context but do not replace meaningful alternative text.

## Caption Reveal

The optional `revealCaption` prop displays captions as overlays that slide into view when users hover over an image or focus its interactive lightbox button.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  enableLightbox
  revealCaption
/>
```

Unlike `showCaptions`, which displays captions beneath images, `revealCaption` presents captions over the bottom of each image.

The effect can be enabled independently of `showCaptions`. When enabled alongside `showCaptions`, both caption-rendering conditions apply, so use `revealCaption` alone when an overlay-only presentation is desired.

When the lightbox is enabled, keyboard users can reveal captions by focusing an image button.

The reveal transition respects the operating system's reduced-motion preference. When reduced motion is enabled, captions appear without the sliding animation.

## Category Filtering

The optional `enableCategoryFilter` prop displays buttons that allow users to filter images by their assigned categories.

Assign a `category` value to each image that should appear in a filter category.

```tsx
const images: GalleryImage[] = [
  {
    src: '/images/mountain.jpg',
    alt: 'Snow-covered mountain peaks.',
    caption: 'Mountain landscape',
    category: 'Mountains',
  },
  {
    src: '/images/forest.jpg',
    alt: 'Sunlight filtering through a forest.',
    caption: 'Forest pathway',
    category: 'Forests',
  },
  {
    src: '/images/coast.jpg',
    alt: 'Waves breaking along a rocky coastline.',
    caption: 'Coastal scenery',
    category: 'Coasts',
  },
];

<PhotoGallery
  title="Nature Photography"
  images={images}
  enableCategoryFilter
/>;
```

The component automatically generates filter buttons from the unique category values in the image collection and sorts them alphabetically.

An All button is provided to restore the complete image collection. Images without a category remain visible when All is selected but are not included in an individual category filter.

The category buttons use native HTML buttons and the `aria-pressed` attribute to communicate the currently selected category to assistive technologies.

## Animated Category Filter Transitions

The optional `animateFilterChanges` prop adds a fade-out and fade-in transition when users select a different category.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  enableCategoryFilter
  animateFilterChanges
/>
```

When a category is selected:

1. The currently displayed gallery fades out.
2. The selected category is updated after the fade-out completes.
3. The newly filtered images fade into view.

The transition uses the gallery container's opacity and has a duration of 250 milliseconds.

The `animateFilterChanges` prop requires `enableCategoryFilter` to be enabled. It is disabled when the operating system's reduced-motion preference is active.

## Lightbox

Enable the lightbox with the `enableLightbox` prop. Users can select an image to view a larger version in an accessible modal dialog.

```tsx
<PhotoGallery title="Nature Photography" images={images} enableLightbox />
```

The lightbox uses the project's `AccessibleModal` component to provide modal dialog behaviour and focus management.

When available, the image's `title` is used as the dialog title. Otherwise, its alternative text is used.

## Image Hover Zoom

The optional `hoverZoom` prop enables a subtle zoom effect when users hover over an image.

When the lightbox is enabled, keyboard users can also trigger the effect by focusing an image button.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  enableLightbox
  hoverZoom
/>
```

The zoom effect is disabled when the user has enabled the operating system's reduced-motion preference.

## Image Hover Lift

The optional `hoverLift` prop enables a subtle lift effect when users hover over an image. The image moves slightly upward and displays a shadow to create a sense of depth.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  enableLightbox
  hoverLift
/>
```

When the lightbox is enabled, keyboard users can also trigger the effect by focusing an image button.

The lift effect can be enabled independently of the hover zoom effect. It is disabled when the user has enabled the operating system's reduced-motion preference.

## Image Overlay

The optional `showOverlay` prop displays an image title or caption in a dark overlay when users hover over an image or focus its lightbox button.

The overlay uses the image's `title` when available, falling back to its `caption`.

```tsx
<PhotoGallery
  title="Nature Photography"
  images={images}
  enableLightbox
  showOverlay
/>
```

The overlay is decorative and hidden from screen readers. Provide meaningful alternative text through the image's `alt` property. Use `showCaptions` when captions need to be available to screen reader users as additional text.

## Fade-in Animation on Scroll

The optional `animateOnView` prop enables a fade-in effect as images enter the viewport.

```tsx
<PhotoGallery title="Nature Photography" images={images} animateOnView />
```

Images fade into view as users scroll through the gallery. The animation uses the Intersection Observer API to detect when individual gallery items become visible.

The animation respects the operating system's reduced-motion preference. When reduced motion is enabled, images appear without the entrance animation.

## Staggered Entrance Animation

The optional `staggerAnimation` prop enables fade-in animations with sequential delays between gallery images.

```tsx
<PhotoGallery title="Nature Photography" images={images} staggerAnimation />
```

Each image transitions into view with a delay based on its position in the gallery, creating a staggered entrance effect.

The `staggerAnimation` prop can be used independently or alongside `animateOnView`. When both are enabled, images fade in as they enter the viewport while retaining their sequential transition delays.

The animation respects the operating system's reduced-motion preference. When reduced motion is enabled, images appear immediately without staggered transitions.

## Responsive Behaviour

The gallery adapts to different viewport sizes.

- Desktop: Uses the configured column count.
- Tablet: Grid and masonry layouts display two columns.
- Mobile: Grid and masonry layouts display one column.

The justified layout adjusts its target image height at different viewport sizes. Deck and mosaic layouts use a responsive image stage with a maximum width of 600 pixels.

## Accessibility

The PhotoGallery component includes the following accessibility considerations:

- Uses semantic section, heading, figure, and figcaption elements.
- Provides an accessible section label using the gallery title.
- Supports descriptive alternative text for images.
- Uses native buttons for images that open the lightbox.
- Provides descriptive button names identifying the image that can be enlarged.
- Uses the accessible `AccessibleModal` component for lightbox interaction.
- Supports keyboard interaction and focus management through the modal.
- Restores focus to the image button when the lightbox closes.
- Uses native category filter buttons with `aria-pressed` to communicate the selected category.
- Supports captions for additional image context.
- Keeps decorative image overlays hidden from screen readers.
- Supports caption reveal on keyboard focus when the lightbox is enabled.
- Supports hover zoom and hover lift effects on keyboard focus when the lightbox is enabled.
- Respects reduced-motion preferences by disabling caption reveal transitions, hover zoom, hover lift transitions, overlay transitions, fade-in animations, staggered entrance transitions, category filter transitions, and mosaic tile animations.
- Provides accessible Previous and Next controls for deck navigation.
- Provides Play and Pause controls for automatic slideshow playback.
- Pauses automatic playback when the mouse pointer enters the deck.
- Pauses automatic playback when keyboard focus enters the deck and keeps it paused after focus leaves until the user explicitly resumes playback.
- Respects reduced-motion preferences by advancing deck images without transition animations.
- Announces the current image position during deck navigation so screen reader users know which image is displayed.

### Alternative Text Guidelines

Provide meaningful alternative text for informative images.

For example:

```tsx
{
  src: '/images/mountain.jpg',
  alt: 'Snow-covered mountain peaks reflected in a clear alpine lake.',
}
```

For images that are purely decorative and do not convey additional information, use an empty alternative text value:

```tsx
{
  src: '/images/decoration.jpg',
  alt: '',
}
```

### Keyboard Interaction

When the lightbox is enabled:

| Key           | Behaviour                                          |
| ------------- | -------------------------------------------------- |
| `Tab`         | Moves keyboard focus between interactive elements. |
| `Shift + Tab` | Moves focus backwards.                             |
| `Enter`       | Opens the selected image.                          |
| `Space`       | Opens the selected image.                          |
| `Escape`      | Closes the lightbox.                               |

Focus returns to the image button that opened the lightbox when the dialog closes.

Category filter buttons are also keyboard accessible through standard native button behaviour:

- `Tab` moves focus between filter buttons.
- `Enter` or `Space` selects the focused category.

### Deck Keyboard Interaction

The deck layout uses native buttons for navigation and slideshow controls.

| Key           | Behaviour                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------- |
| `Tab`         | Moves focus between Previous and Next controls, and Play/Pause when automatic mode is enabled. |
| `Shift + Tab` | Moves focus backwards through the controls.                                                    |
| `Enter`       | Activates the focused control.                                                                 |
| `Space`       | Activates the focused control.                                                                 |

When keyboard focus enters the deck, automatic playback pauses. It remains paused after focus leaves until the user explicitly selects Play.

## Usage Guidelines

- Use grid layouts when consistent image presentation is important.
- Use masonry layouts when images have varied proportions.
- Use justified layouts when images should be arranged into rows.
- Use the deck layout when photographs should be presented as a navigable stack.
- Use the mosaic layout when photographs should be displayed individually with a tile-reveal transition. Configure `mosaicDirection` to choose top-to-bottom, bottom-to-top, left-to-right, right-to-left, or random for a shuffled tile order.
- Provide meaningful alternative text for informative images.
- Enable captions when additional context is useful.
- Use caption reveal when captions should appear over images on hover or keyboard focus.
- Enable category filtering when users need to browse a large collection by category.
- Assign meaningful category values to images that should be filterable.
- Use animated filter transitions sparingly and ensure category filtering remains usable without animation.
- Enable the lightbox when users need to inspect images at a larger size.
- Use image overlays to display titles or captions visually.
- Use hover zoom and hover lift effects sparingly and ensure the gallery remains usable without pointer interaction.
- Use fade-in animations sparingly to avoid distracting users.
- Use staggered animations selectively, particularly for larger galleries.
- Respect reduced-motion preferences when implementing animated effects.
- Use automatic slideshow playback when images should advance without requiring manual navigation.
- Choose a comfortable slideshow interval that gives users enough time to view each image.
- Allow users to pause and resume automatic playback.
- Pause automatic playback on hover and keyboard focus to prevent unexpected movement.

## Examples

The Photo Gallery examples demonstrate:

1. Basic grid gallery.
2. Grid gallery with four columns.
3. Masonry gallery.
4. Justified gallery.
5. Gallery with captions and lightbox.
6. Image hover zoom.
7. Image hover lift.
8. Caption reveal.
9. Image overlay on hover.
10. Fade-in animation on scroll.
11. Staggered entrance animation.
12. Category filtering with animated filter transitions.
13. Manual deck gallery.
14. Mosaic galleries demonstrating four directional tile-reveal transitions and randomized tile reveals.
15. Automatic deck slideshow with configurable playback interval and pause/resume controls.

See `PhotoGalleryExamples.tsx` for working examples.

## Accessibility Target

Designed with WCAG 2.2 Level AA accessibility requirements in mind. Actual accessibility should be verified through automated testing, keyboard testing, and screen reader testing.
