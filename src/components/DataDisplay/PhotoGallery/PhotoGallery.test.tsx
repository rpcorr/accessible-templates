import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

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

describe('PhotoGallery', () => {
  it('renders the gallery images', () => {
    render(<PhotoGallery title="Test Gallery" images={mockImages} />);

    expect(screen.getByAltText('Mountain landscape')).toBeInTheDocument();
    expect(screen.getByAltText('Forest landscape')).toBeInTheDocument();
    expect(screen.getByAltText('Coastal landscape')).toBeInTheDocument();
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
});
