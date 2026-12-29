import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { PhotoGallery } from './PhotoGallery';
import type { GalleryImage } from './PhotoGalleryTypes';

class ResizeObserverMock {
  private callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element) {
    this.callback(
      [
        {
          target,
          contentRect: {
            width: 900,
            height: 600,
          },
        } as ResizeObserverEntry,
      ],
      this as unknown as ResizeObserver,
    );
  }

  unobserve() {}

  disconnect() {}
}

globalThis.ResizeObserver =
  ResizeObserverMock as unknown as typeof ResizeObserver;

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.IntersectionObserver =
  IntersectionObserverMock as unknown as typeof IntersectionObserver;

const mockImages: GalleryImage[] = [
  {
    src: '/image-1.jpg',
    alt: 'Mountain landscape',
    caption: 'Beautiful nature scenery',
    category: 'Mountains',
    width: 800,
    height: 600,
  },
  {
    src: '/image-2.jpg',
    alt: 'Forest landscape',
    caption: 'Lush green forest',
    category: 'Forests',
    width: 800,
    height: 600,
  },
  {
    src: '/image-3.jpg',
    alt: 'Coastal landscape',
    caption: 'Sandy beach with clear water',
    category: 'Coasts',
    width: 800,
    height: 600,
  },
];

afterEach(() => {
  vi.useRealTimers();
});

describe('PhotoGallery', () => {
  it('renders the gallery images', () => {
    render(<PhotoGallery title="Test Gallery" images={mockImages} />);

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();
    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByAltText('Coastal landscape')).toBeInTheDocument();
  });

  it('renders the deck layout with the first image and navigation controls', () => {
    render(
      <PhotoGallery title="Photo Deck" images={mockImages} layout="deck" />,
    );

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'Previous image' }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'Next image' }),
    ).toBeInTheDocument();

    expect(screen.getByText('1 of 3')).toBeInTheDocument();
  });

  it('navigates to the next image when Next is clicked', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery title="Photo Deck" images={mockImages} layout="deck" />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));

    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByText('2 of 3')).toBeInTheDocument();
  });

  it('does not trigger deck animation when reduced motion is preferred', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    const { container } = render(
      <PhotoGallery title="Photo Deck" images={mockImages} layout="deck" />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));

    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByText('2 of 3')).toBeInTheDocument();

    expect(
      container.querySelector('[class*="deckCardNext"]'),
    ).not.toBeInTheDocument();
  });

  it('announces the current image and position to screen readers', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery title="Photo Deck" images={mockImages} layout="deck" />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));

    expect(screen.getAllByRole('status')[1]).toHaveTextContent(
      'Forest landscape, image 2 of 3.',
    );
  });

  it('navigates to the previous image when Previous is clicked', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery title="Photo Deck" images={mockImages} layout="deck" />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }));

    expect(screen.getByAltText('Coastal landscape')).toBeInTheDocument();
    expect(screen.getByText('3 of 3')).toBeInTheDocument();
  });

  it('renders the mosaic tile transition when Next is clicked', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
      }),
    });

    const { container } = render(
      <PhotoGallery
        title="Mosaic Gallery"
        images={mockImages}
        layout="mosaic"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));

    const mosaicOverlay = container.querySelector('[class*="mosaicOverlay"]');

    expect(mosaicOverlay).toBeInTheDocument();
    expect(mosaicOverlay?.querySelectorAll('span')).toHaveLength(96);
    expect(screen.getByText('1 of 3')).toBeInTheDocument();

    const tiles = mosaicOverlay?.querySelectorAll('span');
    const finalTile = tiles?.[tiles.length - 1];

    expect(finalTile).toBeDefined();

    fireEvent(finalTile!, new Event('webkitAnimationEnd', { bubbles: true }));

    expect(screen.getByText('2 of 3')).toBeInTheDocument();
  });

  it('renders the mosaic tile transition when Previous is clicked', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
      }),
    });

    const { container } = render(
      <PhotoGallery
        title="Mosaic Gallery"
        images={mockImages}
        layout="mosaic"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }));

    const mosaicOverlay = container.querySelector('[class*="mosaicOverlay"]');

    expect(mosaicOverlay).toBeInTheDocument();
    expect(mosaicOverlay?.querySelectorAll('span')).toHaveLength(96);
    expect(screen.getByText('1 of 3')).toBeInTheDocument();

    const tiles = mosaicOverlay?.querySelectorAll('span');
    const finalTile = tiles?.[tiles.length - 1];

    expect(finalTile).toBeDefined();

    fireEvent(finalTile!, new Event('webkitAnimationEnd', { bubbles: true }));

    expect(screen.getByText('3 of 3')).toBeInTheDocument();
  });

  it('animates automatic slideshow advancement with the mosaic transition', () => {
    vi.useFakeTimers();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
      }),
    });

    const { container } = render(
      <PhotoGallery
        title="Automatic Mosaic Gallery"
        images={mockImages}
        layout="mosaic"
        deckMode="automatic"
        deckInterval={2000}
      />,
    );

    expect(screen.getByText('1 of 3')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const mosaicOverlay = container.querySelector('[class*="mosaicOverlay"]');

    expect(mosaicOverlay).toBeInTheDocument();
    expect(mosaicOverlay?.querySelectorAll('span')).toHaveLength(96);
    expect(screen.getByText('1 of 3')).toBeInTheDocument();

    const tiles = mosaicOverlay?.querySelectorAll('span');
    const finalTile = tiles?.[tiles.length - 1];

    expect(finalTile).toBeDefined();

    fireEvent(finalTile!, new Event('webkitAnimationEnd', { bubbles: true }));

    expect(screen.getByText('2 of 3')).toBeInTheDocument();
  });

  it('skips the mosaic transition when reduced motion is preferred', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    const { container } = render(
      <PhotoGallery
        title="Mosaic Gallery"
        images={mockImages}
        layout="mosaic"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));

    expect(screen.getByText('2 of 3')).toBeInTheDocument();

    expect(
      container.querySelector('[class*="mosaicOverlay"]'),
    ).not.toBeInTheDocument();
  });

  it('keeps keyboard focus on the navigation buttons after changing images', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery title="Photo Deck" images={mockImages} layout="deck" />,
    );

    const nextButton = screen.getByRole('button', { name: 'Next image' });
    nextButton.focus();

    fireEvent.click(nextButton);

    expect(nextButton).toHaveFocus();
    expect(screen.getByText('2 of 3')).toBeInTheDocument();

    const previousButton = screen.getByRole('button', {
      name: 'Previous image',
    });
    previousButton.focus();

    fireEvent.click(previousButton);

    expect(previousButton).toHaveFocus();
    expect(screen.getByText('1 of 3')).toBeInTheDocument();
  });

  it('renders Play and Pause controls in automatic mode', () => {
    render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
      />,
    );

    expect(
      screen.getByRole('button', { name: 'Pause automatic slideshow' }),
    ).toBeInTheDocument();
  });

  it('pauses and resumes the automatic slideshow', () => {
    render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Pause automatic slideshow' }),
    );

    expect(
      screen.getByRole('button', { name: 'Play automatic slideshow' }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Play automatic slideshow' }),
    );

    expect(
      screen.getByRole('button', { name: 'Pause automatic slideshow' }),
    ).toBeInTheDocument();
  });

  it('wraps to the first image after reaching the last image', () => {
    vi.useFakeTimers();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
        deckInterval={2000}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(6000);
    });

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();
    expect(screen.getByText('1 of 3')).toBeInTheDocument();
  });

  it('automatically advances to the next image after the configured interval', () => {
    vi.useFakeTimers();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
        deckInterval={2000}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByText('2 of 3')).toBeInTheDocument();
  });

  it('does not automatically advance while the slideshow is paused', () => {
    vi.useFakeTimers();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
        deckInterval={2000}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Pause automatic slideshow' }),
    );

    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();
    expect(screen.getByText('1 of 3')).toBeInTheDocument();
  });

  it('applies staggered transition delays to grid images', () => {
    render(
      <PhotoGallery
        title="Staggered Gallery"
        images={mockImages}
        layout="grid"
        staggerAnimation
      />,
    );

    const images = [
      screen.getByAltText('Mountain landscape'),
      screen.getByAltText('Forest landscape'),
      screen.getByAltText('Coastal landscape'),
    ];

    expect(images[0].closest('figure')).toHaveStyle({
      transitionDelay: 'calc(0 * var(--motion-stagger-delay))',
    });

    expect(images[1].closest('figure')).toHaveStyle({
      transitionDelay: 'calc(1 * var(--motion-stagger-delay))',
    });

    expect(images[2].closest('figure')).toHaveStyle({
      transitionDelay: 'calc(2 * var(--motion-stagger-delay))',
    });
  });

  it('applies staggered transition delays to justified images', () => {
    render(
      <PhotoGallery
        title="Justified Staggered Gallery"
        images={mockImages}
        layout="justified"
        staggerAnimation
      />,
    );

    const images = [
      screen.getByAltText('Mountain landscape'),
      screen.getByAltText('Forest landscape'),
      screen.getByAltText('Coastal landscape'),
    ];

    expect(images[0].closest('figure')).toHaveStyle({
      transitionDelay: 'calc(0 * var(--motion-stagger-delay))',
    });

    expect(images[1].closest('figure')).toHaveStyle({
      transitionDelay: 'calc(1 * var(--motion-stagger-delay))',
    });

    expect(images[2].closest('figure')).toHaveStyle({
      transitionDelay: 'calc(2 * var(--motion-stagger-delay))',
    });
  });

  it('supports staggered animation with animateOnView', () => {
    render(
      <PhotoGallery
        title="Animated Gallery"
        images={mockImages}
        layout="grid"
        animateOnView
        staggerAnimation
      />,
    );

    const images = [
      screen.getByAltText('Mountain landscape'),
      screen.getByAltText('Forest landscape'),
      screen.getByAltText('Coastal landscape'),
    ];

    images.forEach((image, index) => {
      expect(image.closest('figure')).toHaveClass(/fadeIn/);
      expect(image.closest('figure')).toHaveStyle({
        transitionDelay: `calc(${index} * var(--motion-stagger-delay))`,
      });
    });
  });

  it('enables fade-in animation when only staggerAnimation is enabled', () => {
    render(
      <PhotoGallery
        title="Staggered Only Gallery"
        images={mockImages}
        staggerAnimation
      />,
    );

    const figures = screen
      .getAllByRole('img')
      .map((image) => image.closest('figure'));

    figures.forEach((figure) => {
      expect(figure).toHaveClass(/fadeIn/);
    });
  });

  it('enables the hover lift effect when hoverLift is true', () => {
    const { container } = render(
      <PhotoGallery title="Nature Gallery" images={mockImages} hoverLift />,
    );

    expect(container.querySelector('[class*="hoverLift"]')).toBeInTheDocument();
  });

  it('does not enable the hover lift effect by default', () => {
    const { container } = render(
      <PhotoGallery title="Nature Gallery" images={mockImages} />,
    );

    expect(
      container.querySelector('[class*="hoverLift"]'),
    ).not.toBeInTheDocument();
  });

  it('renders captions when revealCaption is enabled', () => {
    render(
      <PhotoGallery title="Nature Gallery" images={mockImages} revealCaption />,
    );

    expect(screen.getByText(mockImages[0].caption!)).toBeInTheDocument();
  });

  it('does not render captions when revealCaption is disabled and showCaptions is false', () => {
    render(<PhotoGallery title="Nature Gallery" images={mockImages} />);

    expect(screen.queryByText(mockImages[0].caption!)).not.toBeInTheDocument();
  });

  it('renders captions when showCaptions is enabled', () => {
    render(
      <PhotoGallery title="Nature Gallery" images={mockImages} showCaptions />,
    );

    expect(screen.getByText(mockImages[0].caption!)).toBeInTheDocument();
  });

  it('applies the caption reveal class when revealCaption is enabled', () => {
    const { container } = render(
      <PhotoGallery title="Nature Gallery" images={mockImages} revealCaption />,
    );

    expect(
      container.querySelector('[class*="revealCaption"]'),
    ).toBeInTheDocument();
  });

  it('does not apply the caption reveal class by default', () => {
    const { container } = render(
      <PhotoGallery title="Nature Gallery" images={mockImages} />,
    );

    expect(
      container.querySelector('[class*="revealCaption"]'),
    ).not.toBeInTheDocument();
  });

  it('renders category filter buttons when enabled', () => {
    render(
      <PhotoGallery
        title="Nature Gallery"
        images={mockImages}
        enableCategoryFilter
      />,
    );

    expect(
      screen.getByRole('group', { name: 'Filter images by category' }),
    ).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Mountains' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Forests' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Coasts' })).toBeInTheDocument();
  });

  it('does not render category filters by default', () => {
    render(<PhotoGallery title="Nature Gallery" images={mockImages} />);

    expect(
      screen.queryByRole('group', { name: 'Filter images by category' }),
    ).not.toBeInTheDocument();
  });

  it('selects All by default', () => {
    render(
      <PhotoGallery
        title="Nature Gallery"
        images={mockImages}
        enableCategoryFilter
      />,
    );

    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('filters images by the selected category', () => {
    render(
      <PhotoGallery
        title="Nature Gallery"
        images={mockImages}
        enableCategoryFilter
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Mountains' }));

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();
    expect(screen.queryByAltText('Forest landscape')).not.toBeInTheDocument();
    expect(screen.queryByAltText('Coastal landscape')).not.toBeInTheDocument();
  });

  it('restores all images when the All filter is selected', () => {
    render(
      <PhotoGallery
        title="Nature Gallery"
        images={mockImages}
        enableCategoryFilter
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Mountains' }));
    fireEvent.click(screen.getByRole('button', { name: 'All' }));

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();
    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByAltText('Coastal landscape')).toBeInTheDocument();
  });

  it('updates the pressed state when a category is selected', () => {
    render(
      <PhotoGallery
        title="Nature Gallery"
        images={mockImages}
        enableCategoryFilter
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Forests' }));

    expect(screen.getByRole('button', { name: 'Forests' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('resets the deck to the first image when a category is selected', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
      }),
    });

    render(
      <PhotoGallery
        title="Photo Deck"
        images={mockImages}
        layout="deck"
        enableCategoryFilter
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));

    expect(screen.getByText('2 of 3')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Forests' }));

    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByText('1 of 1')).toBeInTheDocument();
  });

  it('animates automatic advancement when reduced motion is not preferred', () => {
    vi.useFakeTimers();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
      }),
    });

    const { container } = render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
        deckInterval={2000}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(
      container.querySelector('[class*="deckCardNext"]'),
    ).toBeInTheDocument();

    expect(screen.getByText('1 of 3')).toBeInTheDocument();
  });

  it('continues automatic playback after the deck animation finishes', () => {
    vi.useFakeTimers();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
      }),
    });

    const { container } = render(
      <PhotoGallery
        title="Automatic Photo Deck"
        images={mockImages}
        layout="deck"
        deckMode="automatic"
        deckInterval={2000}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const animatedCard = container.querySelector('[class*="deckCardNext"]');

    expect(animatedCard).toBeInTheDocument();

    act(() => {
      //fireEvent.animationEnd(animatedCard!);
      fireEvent(
        animatedCard!,
        new Event('webkitAnimationEnd', { bubbles: true }),
      );
    });

    expect(screen.getByText('2 of 3')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const nextAnimatedCard = container.querySelector('[class*="deckCardNext"]');

    expect(nextAnimatedCard).toBeInTheDocument();
    expect(screen.getByText('2 of 3')).toBeInTheDocument();

    act(() => {
      fireEvent(
        nextAnimatedCard!,
        new Event('webkitAnimationEnd', { bubbles: true }),
      );
    });

    expect(screen.getByText('3 of 3')).toBeInTheDocument();
  });
});
