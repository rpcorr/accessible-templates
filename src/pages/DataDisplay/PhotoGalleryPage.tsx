import { PageLayout } from '../../components/PageLayout/PageLayout';
import PhotoGalleryExamples from '../../components/DataDisplay/PhotoGallery/Examples/PhotoGalleryExamples';
export function PhotoGalleryPage() {
  return (
    <PageLayout title="Photo Gallery">
      <p>
        An accessible image gallery for displaying collections of photographs in
        grid, masonry, or justified layouts. Supports optional image captions,
        responsive layouts, and an interactive lightbox for viewing larger
        versions of images.
      </p>

      <p>
        <strong>Accessibility target:</strong> Designed with WCAG 2.2 Level AA
        accessibility requirements in mind.
      </p>

      <div className="stack">
        <h3>Features</h3>

        <ul>
          <li>
            Supports grid, masonry, and justified image layouts through the{' '}
            <code>layout</code> prop.
          </li>
          <li>
            Supports configurable column counts through the <code>columns</code>{' '}
            prop.
          </li>
          <li>
            Supports optional image captions through the{' '}
            <code>showCaptions</code> prop.
          </li>
          <li>
            Supports an optional lightbox for viewing larger images through the{' '}
            <code>enableLightbox</code> prop.
          </li>
          <li>
            Supports an optional image hover zoom effect through the{' '}
            <code>hoverZoom</code> prop.
          </li>
          <li>
            Uses supplied image dimensions or detects natural image dimensions
            to calculate justified layouts.
          </li>
          <li>Adapts to different viewport sizes.</li>
          <li>Provides an empty-state message when no images are available.</li>
        </ul>

        <h3>Accessibility</h3>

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
          <li>Supports captions to provide additional context for images.</li>
          <li>
            Supports image zoom on keyboard focus when the lightbox is enabled.
          </li>
          <li>
            Respects the user's reduced-motion preference by disabling the zoom
            effect.
          </li>
        </ul>

        <h3>Usage Guidelines</h3>

        <p>
          Use a Photo Gallery when users need to browse a collection of related
          images, such as portfolio photographs, product images, event
          photographs, or travel pictures.
        </p>

        <p>
          Provide meaningful alternative text for informative images. Use empty
          alternative text for images that are purely decorative.
        </p>

        <p>
          Choose a layout that suits the images and the available space. Grid
          layouts work well for consistent image presentation, masonry layouts
          accommodate varied image proportions, and justified layouts arrange
          images into rows.
        </p>

        <p>
          Enable captions when additional image context is useful. Enable the
          lightbox when users need to inspect images at a larger size.
        </p>

        <h3>Examples</h3>

        <p>
          Explore the examples below to see the different layouts, configurable
          columns, captions, lightbox functionality, hover zoom effect, and
          responsive behaviour.
        </p>
      </div>

      <PhotoGalleryExamples />
    </PageLayout>
  );
}
