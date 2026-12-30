export function createMosaicTileOrder(): number[] {
  const tiles = Array.from({ length: 96 }, (_, index) => index);

  for (let index = tiles.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [tiles[index], tiles[randomIndex]] = [tiles[randomIndex], tiles[index]];
  }

  return tiles;
}
