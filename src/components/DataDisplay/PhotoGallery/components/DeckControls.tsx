interface DeckControlsProps {
  deckIndex: number;
  imageCount: number;
  isDeckAnimating: boolean;
  deckMode: 'manual' | 'automatic';
  isDeckPlaying: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onTogglePlayback: () => void;
}

import styles from '../PhotoGallery.module.css';

export function DeckControls({
  deckIndex,
  imageCount,
  isDeckAnimating,
  deckMode,
  isDeckPlaying,
  onPrevious,
  onNext,
  onTogglePlayback,
}: DeckControlsProps) {
  return (
    <div className={styles.deckControls}>
      <button
        type="button"
        onClick={onPrevious}
        disabled={imageCount <= 1}
        aria-disabled={isDeckAnimating || imageCount <= 1}
        aria-label="Previous image"
      >
        Previous
      </button>

      <span className={styles.deckPosition} aria-live="off">
        {deckIndex + 1} of {imageCount}
      </span>

      <button
        type="button"
        onClick={onNext}
        disabled={imageCount <= 1}
        aria-disabled={isDeckAnimating || imageCount <= 1}
        aria-label="Next image"
      >
        Next
      </button>

      {deckMode === 'automatic' && (
        <button
          type="button"
          onClick={onTogglePlayback}
          aria-label={
            isDeckPlaying
              ? 'Pause automatic slideshow'
              : 'Play automatic slideshow'
          }
        >
          {isDeckPlaying ? 'Pause' : 'Play'}
        </button>
      )}
    </div>
  );
}
