import { useId } from 'react';
import { useHorizontalOverflow } from '../../hooks/useHorizontalOverflow';
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps<T extends string> {
  categories: readonly T[];
  selectedCategories: T[];
  onToggleCategory: (category: T) => void;
  onUpdateCategories: (categories: T[]) => void;
  heading?: string;
}

export function CategoryFilter<T extends string>({
  categories,
  selectedCategories,
  onToggleCategory,
  onUpdateCategories,
  heading = 'Filter by category',
}: CategoryFilterProps<T>) {
  const headingId = useId();
  const { containerRef, showRightFade } = useHorizontalOverflow();

  return (
    <div className="stack">
      <h2 id={headingId}>{heading}</h2>

      <div
        className={`${styles.filterListContainer} ${
          showRightFade ? styles.showRightFade : ''
        }`}
      >
        <div
          className={styles.filters}
          ref={containerRef}
          role="group"
          aria-labelledby={headingId}
        >
          <button
            type="button"
            aria-pressed={selectedCategories.length === 0}
            onClick={() => onUpdateCategories([])}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategories.includes(category)}
              onClick={() => onToggleCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
