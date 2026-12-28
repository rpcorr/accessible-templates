import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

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
    width: 800,
    height: 600,
  },
  {
    src: '/image-2.jpg',
    alt: 'Forest landscape',
    width: 800,
    height: 600,
  },
  {
    src: '/image-3.jpg',
    alt: 'Coastal landscape',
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
});
