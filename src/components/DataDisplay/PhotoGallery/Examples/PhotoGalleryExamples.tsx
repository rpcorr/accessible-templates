import { PhotoGallery } from '..';
import { galleryImages } from '../../../../data/photoGalleryExampleData';
import { Tabs } from '../../../ContentFeedback/Tab';

export default function PhotoGalleryExamples() {
  return (
    <div className="stack">
      <h3>Examples</h3>

      <Tabs
        tabs={[
          {
            id: 'layouts',
            label: 'Layouts',
            content: (
              <div className="stack">
                <section className="stack">
                  <h4>Basic Grid Gallery</h4>
                  <p>
                    Display images in a consistent grid with three columns. This
                    layout works well for collections of photographs with a
                    uniform presentation.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                  />
                </section>

                <section className="stack">
                  <h4>Grid Gallery with Four Columns</h4>
                  <p>
                    Increase the number of columns to display more images across
                    the available space. The gallery adapts to smaller
                    viewports.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                    columns={4}
                  />
                </section>

                <section className="stack">
                  <h4>Masonry Gallery</h4>
                  <p>
                    Arrange images in columns while preserving their natural
                    proportions. This layout works well for photographs with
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
                  <h4>Justified Gallery</h4>
                  <p>
                    Arrange images into rows with consistent target heights.
                    Images are resized proportionally to fill each completed
                    row.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="justified"
                  />
                </section>
              </div>
            ),
          },
          {
            id: 'viewing',
            label: 'Viewing & Interaction',
            content: (
              <div className="stack">
                <section className="stack">
                  <h4>Gallery with Captions and Lightbox</h4>
                  <p>
                    Display descriptive captions beneath images and allow users
                    to open individual photographs in a larger modal view.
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
                  <h4>Image Hover Zoom</h4>
                  <p>
                    Images enlarge slightly when hovered over with a mouse or
                    focused using the keyboard. The effect respects
                    reduced-motion preferences.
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
                  <h4>Image Overlay on Hover</h4>
                  <p>
                    Display an image title or caption in a dark overlay when
                    hovering over an image or focusing it with the keyboard.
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
                  <h4>Image Hover Lift</h4>
                  <p>
                    Images lift slightly and display a subtle shadow when
                    hovered or keyboard-focused.
                  </p>
                  <PhotoGallery
                    title="Image Hover Lift"
                    images={galleryImages}
                    hoverLift
                    enableLightbox
                  />
                </section>

                <section className="stack">
                  <h4>Caption Reveal</h4>
                  <p>
                    Captions slide into view over the bottom of an image when
                    hovered or keyboard-focused. The effect respects
                    reduced-motion preferences.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                    columns={3}
                    revealCaption
                    enableLightbox
                  />
                </section>

                <section className="stack">
                  <h4>Category Filtering</h4>
                  <p>
                    Filter photographs by category using accessible buttons.
                    Select All to restore the complete gallery.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                    columns={3}
                    enableCategoryFilter
                    animateFilterChanges
                    showCaptions
                    enableLightbox
                  />
                </section>

                <section className="stack">
                  <h4>Deck Gallery</h4>
                  <p>
                    Display photographs in a stacked deck, with the current
                    image prominently displayed above the others. Users can move
                    through the collection using the Previous and Next controls.
                    The layout also supports automatic slideshow playback when
                    enabled.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="deck"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery</h4>
                  <p>
                    Display one photograph at a time in a rectangular frame.
                    Navigate between photographs using a randomized mosaic of
                    fading square tiles, without stacked cards or slide
                    animations. The transition supports manual navigation and
                    automatic playback, and respects reduced-motion preferences.
                  </p>
                  <PhotoGallery
                    title="Mosaic Nature Gallery"
                    images={galleryImages}
                    layout="mosaic"
                  />
                </section>

                <section className="stack">
                  <h4>Automatic Deck Slideshow</h4>
                  <p>
                    Automatically advance through photographs at a configurable
                    interval. Users can pause and resume playback using the
                    accessible Play and Pause controls. The slideshow respects
                    reduced-motion preferences.
                  </p>
                  <PhotoGallery
                    title="Automatic Nature Slideshow"
                    images={galleryImages}
                    layout="deck"
                    deckMode="automatic"
                    deckInterval={3000}
                  />
                </section>
              </div>
            ),
          },
          {
            id: 'animations',
            label: 'Animations',
            content: (
              <div className="stack">
                <section className="stack">
                  <h4>Fade-in on Scroll</h4>
                  <p>
                    Images fade into view as they enter the viewport while
                    scrolling. The animation respects reduced-motion
                    preferences.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                    columns={3}
                    animateOnView
                  />
                </section>

                <section className="stack">
                  <h4>Staggered Entrance Animation</h4>
                  <p>
                    Images fade into view sequentially as they enter the
                    viewport. Each image has a progressively longer delay,
                    creating a staggered entrance effect. The animation respects
                    reduced-motion preferences.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                    columns={3}
                    staggerAnimation
                  />
                </section>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
