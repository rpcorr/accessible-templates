import { describe, expect, it } from 'vitest';

import { createMosaicTileOrder } from './mosaicUtils';

describe('createMosaicTileOrder', () => {
  it('returns all 96 tiles in top-to-bottom order by default', () => {
    const result = createMosaicTileOrder();

    expect(result).toHaveLength(96);
    expect(result).toEqual(Array.from({ length: 96 }, (_, index) => index));
  });

  it('returns tiles in bottom-to-top order', () => {
    const result = createMosaicTileOrder('bottom-to-top');

    expect(result).toHaveLength(96);
    expect(result.slice(0, 12)).toEqual(
      Array.from({ length: 12 }, (_, index) => 84 + index),
    );
    expect(result.slice(-12)).toEqual(
      Array.from({ length: 12 }, (_, index) => index),
    );
  });

  it('returns tiles in left-to-right order', () => {
    const result = createMosaicTileOrder('left-to-right');

    expect(result).toHaveLength(96);
    expect(result.slice(0, 8)).toEqual([0, 12, 24, 36, 48, 60, 72, 84]);
  });

  it('returns tiles in right-to-left order', () => {
    const result = createMosaicTileOrder('right-to-left');

    expect(result).toHaveLength(96);
    expect(result.slice(0, 8)).toEqual([11, 23, 35, 47, 59, 71, 83, 95]);
  });

  it('returns all 96 tiles in random order', () => {
    const result = createMosaicTileOrder('random');

    expect(result).toHaveLength(96);
    expect([...result].sort((a, b) => a - b)).toEqual(
      Array.from({ length: 96 }, (_, index) => index),
    );
  });

  it('includes every tile exactly once for each direction', () => {
    const directions = [
      'top-to-bottom',
      'bottom-to-top',
      'left-to-right',
      'right-to-left',
      'random',
    ] as const;

    directions.forEach((direction) => {
      const result = createMosaicTileOrder(direction);

      expect([...result].sort((a, b) => a - b)).toEqual(
        Array.from({ length: 96 }, (_, index) => index),
      );
    });
  });
});
