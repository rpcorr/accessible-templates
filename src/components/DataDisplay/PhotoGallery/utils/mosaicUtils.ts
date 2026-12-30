import type { MosaicDirection } from '../PhotoGalleryTypes';

export function createMosaicTileOrder(
  direction: MosaicDirection = 'top-to-bottom',
): number[] {
  const columns = 12;
  const rows = 8;
  const tiles: number[] = [];

  if (direction === 'top-to-bottom') {
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        tiles.push(row * columns + column);
      }
    }
  }

  if (direction === 'bottom-to-top') {
    for (let row = rows - 1; row >= 0; row--) {
      for (let column = 0; column < columns; column++) {
        tiles.push(row * columns + column);
      }
    }
  }

  if (direction === 'left-to-right') {
    for (let column = 0; column < columns; column++) {
      for (let row = 0; row < rows; row++) {
        tiles.push(row * columns + column);
      }
    }
  }

  if (direction === 'right-to-left') {
    for (let column = columns - 1; column >= 0; column--) {
      for (let row = 0; row < rows; row++) {
        tiles.push(row * columns + column);
      }
    }
  }

  if (direction === 'random') {
    for (let i = 0; i < rows * columns; i++) {
      tiles.push(i);
    }

    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
  }

  return tiles;
}
