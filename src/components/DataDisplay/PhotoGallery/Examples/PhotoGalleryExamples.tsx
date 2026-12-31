import { PhotoGallery } from '..';
import { galleryImages } from '../../../../data/photoGalleryExampleData';
import { Tabs } from '../../../ContentFeedback/Tab';

export default function PhotoGalleryExamples() {
  return (
    <div className="stack">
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
            id: 'captions-filtering',
            label: 'Captions & Filtering',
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
              </div>
            ),
          },
          {
            id: 'mosaic',
            label: 'Mosaic Transitions',
            content: (
              <div className="stack">
                <section className="stack">
                  <h4>Mosaic Gallery — Top to Bottom</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    progressing row by row from the top to the bottom. Supports
                    manual navigation and automatic playback.
                  </p>
                  <PhotoGallery
                    title="Top-to-Bottom Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="top-to-bottom"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Bottom to Top</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    progressing row by row from the bottom to the top.
                  </p>
                  <PhotoGallery
                    title="Bottom-to-Top Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="bottom-to-top"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Left to Right</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    progressing column by column from the left to the right.
                  </p>
                  <PhotoGallery
                    title="Left-to-Right Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="left-to-right"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Right to Left</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    progressing column by column from the right to the left.
                  </p>
                  <PhotoGallery
                    title="Right-to-Left Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="right-to-left"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Random</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles
                    in a randomized sequence. Each transition uses a newly
                    shuffled tile order. Supports manual navigation and
                    automatic playback.
                  </p>
                  <PhotoGallery
                    title="Random Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="random"
                  />
                </section>
                <section className="stack">
                  <h4>Mosaic Gallery — Diagonal Top Left to Bottom Right</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    sweeping diagonally from the top-left corner to the
                    bottom-right corner.
                  </p>
                  <PhotoGallery
                    title="Diagonal Top-Left-to-Bottom-Right Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="diagonal-top-left-to-bottom-right"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Diagonal Top Right to Bottom Left</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    sweeping diagonally from the top-right corner to the
                    bottom-left corner.
                  </p>
                  <PhotoGallery
                    title="Diagonal Top-Right-to-Bottom-Left Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="diagonal-top-right-to-bottom-left"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Diagonal Bottom Left to Top Right</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    sweeping diagonally from the bottom-left corner to the
                    top-right corner.
                  </p>
                  <PhotoGallery
                    title="Diagonal Bottom-Left-to-Top-Right Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="diagonal-bottom-left-to-top-right"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Diagonal Bottom Right to Top Left</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    sweeping diagonally from the bottom-right corner to the
                    top-left corner.
                  </p>
                  <PhotoGallery
                    title="Diagonal Bottom-Right-to-Top-Left Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="diagonal-bottom-right-to-top-left"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Centre to Corners</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    expanding outward from the centre towards all four corners.
                  </p>
                  <PhotoGallery
                    title="Centre-to-Corners Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="center-to-corners"
                  />
                </section>

                <section className="stack">
                  <h4>Mosaic Gallery — Corners to Centre</h4>
                  <p>
                    Reveal the incoming photograph through fading mosaic tiles,
                    moving inward from all four corners towards the centre.
                  </p>
                  <PhotoGallery
                    title="Corners-to-Centre Mosaic Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection="corners-to-center"
                  />
                </section>
              </div>
            ),
          },
          {
            id: 'photo-deck',
            label: 'Photo Deck',
            content: (
              <div className="stack">
                <section className="stack">
                  <h4>Deck Gallery</h4>
                  <p>
                    Display photographs in a stacked deck, with the current
                    image prominently displayed above the others. Users can move
                    through the collection using the Previous and Next controls.
                  </p>
                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="deck"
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
