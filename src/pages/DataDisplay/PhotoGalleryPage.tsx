import { PageLayout } from '../../components/PageLayout/PageLayout';
import PhotoGalleryExamples from '../../components/DataDisplay/PhotoGallery/Examples/PhotoGalleryExamples';

export function PhotoGalleryPage() {
  return (
    <PageLayout title="Photo Gallery">
      <p>
        An accessible image gallery for displaying collections of photographs in
        grid, masonry, justified, stacked deck, or mosaic layouts. Supports
        optional image captions, caption reveal on hover and keyboard focus,
        category filtering, responsive layouts, an interactive lightbox for
        viewing larger images, hover zoom, hover lift effects, image overlays,
        fade-in animations on scroll, staggered entrance animations, animated
        category filter transitions, manual photo deck navigation, automatic
        slideshow playback, and eleven configurable mosaic tile-reveal patterns,
        including four directional, four diagonal, centre-to-corners,
        corners-to-centre, and randomized transitions. Explore the examples
        using the tabs, organized by layouts, captions and filtering, mosaic
        transitions, photo deck, and animations.
      </p>

      <p>
        <strong>Accessibility target:</strong> Designed with WCAG 2.2 Level AA
        accessibility requirements in mind.
      </p>

      <div className="stack">
        <details className="stack">
          <summary>
            <strong>Features</strong>
          </summary>

          <ul>
            <li>
              Supports grid, masonry, justified, deck, and mosaic image layouts
              through the <code>layout</code> prop.
            </li>
            <li>
              Supports configurable column counts through the{' '}
              <code>columns</code> prop.
            </li>
            <li>
              Supports optional image captions through the{' '}
              <code>showCaptions</code> prop.
            </li>
            <li>
              Supports captions that slide into view on hover and keyboard focus
              through the <code>revealCaption</code> prop.
            </li>
            <li>
              Supports category-based image filtering through the{' '}
              <code>enableCategoryFilter</code> prop, with an All button to
              restore the complete gallery.
            </li>
            <li>
              Supports optional fade-out and fade-in transitions when changing
              categories through the <code>animateFilterChanges</code> prop.
            </li>
            <li>
              Supports an interactive photo deck that displays the current image
              prominently above a stack of photographs, with a landscape 3:2
              presentation.
            </li>
            <li>
              Supports manual photo deck navigation through Previous and Next
              controls.
            </li>
            <li>
              Supports automatic slideshow playback in the deck layout through
              the <code>deckMode</code> and <code>deckInterval</code> props.
            </li>
            <li>Supports configurable automatic slideshow intervals.</li>
            <li>
              Announces the current image and its position in the deck to screen
              readers during manual navigation.
            </li>
            <li>
              Supports a mosaic gallery that displays one photograph at a time
              within a landscape 3:2 presentation.
            </li>
            <li>
              Supports eleven configurable mosaic tile-reveal patterns through
              the <code>mosaicDirection</code> prop: top-to-bottom,
              bottom-to-top, left-to-right, right-to-left, four diagonal
              directions, centre-to-corners, corners-to-centre, and random. The
              default direction is top-to-bottom.
            </li>
            <li>
              Supports mosaic transitions during manual navigation and automatic
              slideshow playback, where applicable.
            </li>
            <li>
              Supports an optional lightbox for viewing larger images through
              the <code>enableLightbox</code> prop.
            </li>
            <li>
              Supports an optional image hover zoom effect through the{' '}
              <code>hoverZoom</code> prop.
            </li>
            <li>
              Supports an optional image hover lift effect with a subtle shadow
              through the <code>hoverLift</code> prop.
            </li>
            <li>
              Supports image title or caption overlays on hover and keyboard
              focus through the <code>showOverlay</code> prop.
            </li>
            <li>
              Supports optional fade-in animations as images enter the viewport
              through the <code>animateOnView</code> prop.
            </li>
            <li>
              Supports staggered entrance animations, introducing images
              sequentially through the <code>staggerAnimation</code> prop.
            </li>
            <li>
              Uses supplied image dimensions or detects natural image dimensions
              to calculate justified layouts.
            </li>
            <li>Adapts to different viewport sizes.</li>
            <li>
              Provides an empty-state message when no images are available.
            </li>
          </ul>
        </details>

        <details className="stack">
          <summary>
            <strong>Accessibility</strong>
          </summary>

          <ul>
            <li>
              Uses semantic section, heading, figure, and figcaption elements.
            </li>
            <li>
              Supports descriptive alternative text through each image's{' '}
              <code>alt</code> property.
            </li>
            <li>
              Uses native buttons to make images that open the lightbox keyboard
              accessible.
            </li>
            <li>
              Provides accessible button names identifying which image can be
              enlarged.
            </li>
            <li>Uses an accessible modal dialog for the lightbox.</li>
            <li>
              Supports keyboard interaction and focus management through the
              modal.
            </li>
            <li>
              Uses native category filter buttons with <code>aria-pressed</code>{' '}
              to communicate the currently selected category.
            </li>
            <li>
              Provides Previous and Next controls for keyboard-accessible photo
              deck navigation.
            </li>
            <li>
              Announces the current photo and its position through a live status
              region during manual deck navigation.
            </li>
            <li>Supports captions to provide additional context for images.</li>
            <li>
              Supports caption reveal on keyboard focus when the lightbox is
              enabled.
            </li>
            <li>
              Supports image zoom and lift effects on keyboard focus when the
              lightbox is enabled.
            </li>
            <li>
              Displays image overlays on keyboard focus when the lightbox is
              enabled.
            </li>
            <li>
              Respects reduced-motion preferences by disabling caption reveal
              transitions, hover zoom, hover lift transitions, overlay
              transitions, fade-in animations, staggered entrance animations,
              category filter transitions, photo deck movement animations, and
              mosaic tile animations. Photo deck navigation continues without
              animation.
            </li>
          </ul>
        </details>

        <details className="stack">
          <summary>
            <strong>Usage Guidelines</strong>
          </summary>

          <p>
            Use a Photo Gallery when users need to browse a collection of
            related images, such as portfolio photographs, product images, event
            photographs, or travel pictures.
          </p>

          <p>
            Provide meaningful alternative text for informative images. Use
            empty alternative text for images that are purely decorative.
          </p>

          <p>
            Choose a layout that suits the images and the available space. Grid
            layouts work well for consistent image presentation, masonry layouts
            accommodate varied image proportions, justified layouts arrange
            images into rows, deck layouts present a prominent photograph above
            a stack of images, and mosaic layouts display one photograph at a
            time with a tile-based transition.
          </p>

          <p>
            Enable category filtering when images belong to distinct categories
            and users need to narrow the collection. Provide a category for each
            image that should appear in a filter category.
          </p>

          <p>
            Enable animated category filter transitions when a subtle visual
            transition between filtered collections is desired. These
            transitions respect reduced-motion preferences.
          </p>

          <p>
            Use manual deck navigation when users should control which
            photograph they view. The Previous and Next controls allow users to
            move through the collection one image at a time.
          </p>

          <p>
            Enable automatic slideshow playback when photographs should advance
            without requiring manual navigation. Configure the interval to
            control how frequently the displayed photograph changes.
          </p>

          <p>
            Use the mosaic layout when a single-image presentation with a
            tile-reveal effect is desired. Configure the{' '}
            <code>mosaicDirection</code> prop to select from eleven transition
            patterns: four directional patterns, four diagonal patterns,
            centre-to-corners, corners-to-centre, or random for a shuffled tile
            sequence. The default direction is top-to-bottom. The transition
            works with manual navigation and automatic slideshow playback.
          </p>

          <p>
            Enable captions when additional image context is useful. Use caption
            reveal when captions should appear over images on hover or keyboard
            focus. Enable the lightbox when users need to inspect images at a
            larger size.
          </p>

          <p>
            Use image overlays to display a title or caption visually when users
            hover over or focus an image. Enable the lightbox to provide
            keyboard focus for images that are not otherwise interactive.
          </p>

          <p>
            Use hover zoom and hover lift effects sparingly to provide visual
            feedback. Both effects support pointer hover and keyboard focus when
            the lightbox is enabled.
          </p>

          <p>
            Use fade-in animations to introduce images as they enter the
            viewport. Use staggered entrance animations when a sequential
            presentation is desired. Animation options respect reduced-motion
            preferences.
          </p>
        </details>

        <h3>Examples</h3>

        <p>
          Explore the examples using the tabs above. Each tab groups related
          gallery features and demonstrates their configuration and behaviour.
        </p>
      </div>

      <PhotoGalleryExamples />
    </PageLayout>
  );
}
