import { PhotoGallery } from '..';
import { galleryImages } from '../../../../data/photoGalleryExampleData';

export default function PhotoGalleryExamples() {
  return (
    <div className="stack">
      <section className="stack">
        <h3>Basic Grid Gallery</h3>

        <p>
          Display images in a consistent grid with three columns. This layout
          works well for collections of photographs with a uniform presentation.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="grid"
        />
      </section>

      <section className="stack">
        <h3>Grid Gallery with Four Columns</h3>

        <p>
          Increase the number of columns to display more images across the
          available space. The gallery adapts to smaller viewports.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="grid"
          columns={4}
        />
      </section>

      <section className="stack">
        <h3>Masonry Gallery</h3>

        <p>
          Arrange images in columns while preserving their natural proportions.
          This layout works well for collections containing photographs with
          different dimensions.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="masonry"
          columns={3}
        />
      </section>

      <section className="stack">
        <h3>Justified Gallery</h3>

        <p>
          Arrange images into rows with consistent target heights. Images are
          resized proportionally to fill each completed row.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="justified"
        />
      </section>

      <section className="stack">
        <h3>Gallery with Captions and Lightbox</h3>

        <p>
          Display descriptive captions beneath images and allow users to open
          individual photographs in a larger modal view. Images can be opened
          using a mouse, keyboard, or other assistive input.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="grid"
          columns={3}
          showCaptions
          enableLightbox
        />
      </section>
      <section className="stack">
        <h3>Image Hover Zoom</h3>
        <p>
          Images enlarge slightly when hovered over with a mouse or focused
          using the keyboard. The effect respects reduced-motion preferences.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="grid"
          columns={3}
          enableLightbox
          hoverZoom
        />
      </section>

      <section className="stack">
        <h3>Image Overlay on Hover</h3>

        <p>
          Display an image title or caption in a dark overlay when hovering over
          an image or focusing it with the keyboard.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="grid"
          columns={3}
          enableLightbox
          showOverlay
        />
      </section>

      <section className="stack">
        <h3>Fade-in on Scroll</h3>

        <p>
          Images fade into view as they enter the viewport while scrolling. The
          animation respects reduced-motion preferences.
        </p>

        <PhotoGallery
          title="Nature Photography"
          images={galleryImages}
          layout="grid"
          columns={3}
          animateOnView
        />
      </section>
    </div>
  );
}
