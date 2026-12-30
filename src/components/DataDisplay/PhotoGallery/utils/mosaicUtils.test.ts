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

  it('reveals tiles diagonally from top-left to bottom-right', () => {
    const result = createMosaicTileOrder('diagonal-top-left-to-bottom-right');

    expect(result[0]).toBe(0);
    expect(result[result.length - 1]).toBe(95);
  });

  it('reveals tiles diagonally from top-right to bottom-left', () => {
    const result = createMosaicTileOrder('diagonal-top-right-to-bottom-left');

    expect(result[0]).toBe(11);
    expect(result[result.length - 1]).toBe(84);
  });

  it('reveals tiles diagonally from bottom-left to top-right', () => {
    const result = createMosaicTileOrder('diagonal-bottom-left-to-top-right');

    expect(result[0]).toBe(84);
    expect(result[result.length - 1]).toBe(11);
  });

  it('reveals tiles diagonally from bottom-right to top-left', () => {
    const result = createMosaicTileOrder('diagonal-bottom-right-to-top-left');

    expect(result[0]).toBe(95);
    expect(result[result.length - 1]).toBe(0);
  });

  it('reveals tiles from the centre towards the corners', () => {
    const result = createMosaicTileOrder('center-to-corners');

    expect(result.slice(0, 4)).toEqual([41, 42, 53, 54]);
    expect(result.slice(-4)).toEqual([0, 11, 84, 95]);
  });

  it('reveals tiles from the corners towards the centre', () => {
    const result = createMosaicTileOrder('corners-to-center');

    expect(result.slice(0, 4)).toEqual([0, 11, 84, 95]);
    expect(result.slice(-4)).toEqual([41, 42, 53, 54]);
  });

  it('includes every tile exactly once for each direction', () => {
    const directions = [
      'top-to-bottom',
      'bottom-to-top',
      'left-to-right',
      'right-to-left',
      'random',
      'diagonal-top-left-to-bottom-right',
      'diagonal-top-right-to-bottom-left',
      'diagonal-bottom-left-to-top-right',
      'diagonal-bottom-right-to-top-left',
      'center-to-corners',
      'corners-to-center',
    ] as const;

    directions.forEach((direction) => {
      const result = createMosaicTileOrder(direction);

      expect(result).toHaveLength(96);
      expect([...result].sort((a, b) => a - b)).toEqual(
        Array.from({ length: 96 }, (_, index) => index),
      );
    });
  });
});
