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

  const allTiles = Array.from({ length: rows * columns }, (_, index) => index);

  if (direction.startsWith('diagonal-')) {
    const diagonalDirections: Record<
      string,
      (row: number, column: number) => number
    > = {
      'diagonal-top-left-to-bottom-right': (row, column) => row + column,
      'diagonal-top-right-to-bottom-left': (row, column) =>
        row + (columns - 1 - column),
      'diagonal-bottom-left-to-top-right': (row, column) =>
        rows - 1 - row + column,
      'diagonal-bottom-right-to-top-left': (row, column) =>
        rows - 1 - row + (columns - 1 - column),
    };

    const getDiagonalDistance = diagonalDirections[direction];

    tiles.push(
      ...allTiles.sort((a, b) => {
        const rowA = Math.floor(a / columns);
        const columnA = a % columns;
        const rowB = Math.floor(b / columns);
        const columnB = b % columns;

        return (
          getDiagonalDistance(rowA, columnA) -
            getDiagonalDistance(rowB, columnB) || a - b
        );
      }),
    );
  }

  if (direction === 'center-to-corners' || direction === 'corners-to-center') {
    const centerColumn = (columns - 1) / 2;
    const centerRow = (rows - 1) / 2;

    tiles.push(
      ...allTiles.sort((a, b) => {
        const rowA = Math.floor(a / columns);
        const columnA = a % columns;
        const rowB = Math.floor(b / columns);
        const columnB = b % columns;

        const distanceA =
          (rowA - centerRow) ** 2 + (columnA - centerColumn) ** 2;

        const distanceB =
          (rowB - centerRow) ** 2 + (columnB - centerColumn) ** 2;

        const difference =
          direction === 'center-to-corners'
            ? distanceA - distanceB
            : distanceB - distanceA;

        return difference || a - b;
      }),
    );
  }

  return tiles;
}
