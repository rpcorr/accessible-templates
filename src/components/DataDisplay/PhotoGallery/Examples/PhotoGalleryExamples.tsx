import { useState } from 'react';
import { PhotoGallery } from '..';
import type { PhotoGalleryProps } from '../PhotoGalleryTypes';
import { galleryImages } from '../../../../data/photoGalleryExampleData';
import { mosaicDirectionOptions } from '../../../../data/photoGalleryMosaicDirections';
import {
  galleryEffectOptions,
  type GalleryEffect,
} from '../../../../data/photoGalleryEffectOptions';
import {
  galleryDeckOptions,
  type GalleryDeckMode,
} from '../../../../data/photoGalleryDeckOptions';
import { Tabs } from '../../../ContentFeedback/Tab';
import { RadioGroup } from '../../../FormControls/RadioGroup';

export default function PhotoGalleryExamples() {
  const [selectedMosaicDirection, setSelectedMosaicDirection] =
    useState<NonNullable<PhotoGalleryProps['mosaicDirection']>>(
      'top-to-bottom',
    );

  const [selectedGalleryEffect, setSelectedGalleryEffect] =
    useState<GalleryEffect>('hoverZoom');

  const [selectedDeckMode, setSelectedDeckMode] =
    useState<GalleryDeckMode>('manual');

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
            id: 'captions-effects-filtering',
            label: 'Captions, Effects & Filtering',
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
                  <h4>Image Effects</h4>
                  <p>
                    Choose an image effect to explore how it changes the gallery
                    presentation.
                  </p>

                  <RadioGroup
                    label="Image effect"
                    name="gallery-effect"
                    options={galleryEffectOptions}
                    value={selectedGalleryEffect}
                    onChange={(value) =>
                      setSelectedGalleryEffect(value as GalleryEffect)
                    }
                    orientation="horizontal"
                  />

                  <p>
                    {
                      galleryEffectOptions.find(
                        (option) => option.value === selectedGalleryEffect,
                      )?.description
                    }
                  </p>

                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="grid"
                    columns={3}
                    enableLightbox
                    hoverZoom={selectedGalleryEffect === 'hoverZoom'}
                    showOverlay={selectedGalleryEffect === 'showOverlay'}
                    hoverLift={selectedGalleryEffect === 'hoverLift'}
                    revealCaption={selectedGalleryEffect === 'revealCaption'}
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
                  <h4>Mosaic Gallery</h4>
                  <p>
                    Choose a transition direction to see how the incoming
                    photograph is revealed through the mosaic tiles.
                  </p>

                  <RadioGroup
                    label="Mosaic transition direction"
                    name="mosaic-direction"
                    options={mosaicDirectionOptions}
                    value={selectedMosaicDirection}
                    onChange={(value) =>
                      setSelectedMosaicDirection(
                        value as NonNullable<
                          PhotoGalleryProps['mosaicDirection']
                        >,
                      )
                    }
                    orientation="horizontal"
                  />

                  <p>
                    {
                      mosaicDirectionOptions.find(
                        (option) => option.value === selectedMosaicDirection,
                      )?.description
                    }
                  </p>

                  <PhotoGallery
                    title="Mosaic Transition Gallery"
                    images={galleryImages}
                    layout="mosaic"
                    mosaicDirection={selectedMosaicDirection}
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
                  <h4>Photo Deck</h4>
                  <p>
                    Choose manual navigation or automatic slideshow playback to
                    explore the stacked photo deck.
                  </p>

                  <RadioGroup
                    label="Photo deck playback mode"
                    name="photo-deck-mode"
                    options={galleryDeckOptions}
                    value={selectedDeckMode}
                    onChange={(value) =>
                      setSelectedDeckMode(value as GalleryDeckMode)
                    }
                    orientation="horizontal"
                  />

                  <p>
                    {
                      galleryDeckOptions.find(
                        (option) => option.value === selectedDeckMode,
                      )?.description
                    }
                  </p>

                  <PhotoGallery
                    title="Nature Photography"
                    images={galleryImages}
                    layout="deck"
                    deckMode={selectedDeckMode}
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
