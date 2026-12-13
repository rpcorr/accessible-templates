import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import styles from './ProgressIndicator.module.css';

export type ProgressIndicatorVariant = 'linear' | 'circular' | 'icon' | 'fill';

export type ProgressIndicatorSize = 'default' | 'compact';

export type ProgressIndicatorColour =
  | 'default'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

interface ProgressIndicatorProps {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: ProgressIndicatorVariant;
  colour?: ProgressIndicatorColour;
  wavy?: boolean;
  icon?: ReactNode;
  size?: ProgressIndicatorSize;
  animateOnView?: boolean;
}

const ProgressIndicator = ({
  value,
  max = 100,
  label,
  showValue = false,
  variant = 'linear',
  colour = 'default',
  wavy = false,
  icon,
  size = 'default',
  animateOnView = false,
}: ProgressIndicatorProps) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const isVisible = !animateOnView || prefersReducedMotion || hasEnteredView;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (!animateOnView || prefersReducedMotion || hasEnteredView) {
      return;
    }

    const element = progressRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [animateOnView, prefersReducedMotion, hasEnteredView]);

  const isDeterminate = value !== undefined;
  const percentage = isDeterminate
    ? Math.min(Math.max((value / max) * 100, 0), 100)
    : undefined;
  const animatedPercentage = animateOnView && !isVisible ? 0 : percentage;
  const accessibleLabel = label || 'Progress';
  if (variant === 'icon') {
    return (
      <div ref={progressRef} className={styles.iconContainer}>
        {label && <span className={styles.iconLabel}>{label}</span>}
        <div
          className={styles.iconProgress}
          role="progressbar"
          aria-label={accessibleLabel}
          aria-valuemin={0}
          aria-valuemax={max}
          {...(isDeterminate ? { 'aria-valuenow': value } : {})}
        >
          {showValue && isDeterminate && (
            <div className={styles.iconValue}>
              {Math.round(percentage ?? 0)}%
            </div>
          )}
          <div className={styles.iconTrack}>
            <div
              className={`${styles.iconBar} ${styles[colour]}`}
              style={
                isDeterminate
                  ? ({
                      '--progress': `${animatedPercentage}%`,
                    } as CSSProperties)
                  : undefined
              }
            />
          </div>
          {icon && (
            <div
              className={styles.progressIcon}
              style={
                isDeterminate
                  ? ({
                      '--progress': `${animatedPercentage}%`,
                    } as CSSProperties)
                  : undefined
              }
              aria-hidden="true"
            >
              {icon}
            </div>
          )}
        </div>
      </div>
    );
  }
  if (variant === 'fill') {
    return (
      <div ref={progressRef} className={styles.fillContainer}>
        {label && <span className={styles.fillLabel}>{label}</span>}
        <div
          className={styles.fillProgress}
          role="progressbar"
          aria-label={accessibleLabel}
          aria-valuemin={0}
          aria-valuemax={max}
          {...(isDeterminate ? { 'aria-valuenow': value } : {})}
        >
          {showValue && isDeterminate && (
            <div className={styles.fillValue}>
              {Math.round(percentage ?? 0)}%
            </div>
          )}
          <div className={styles.fillShape}>
            <div
              className={`${styles.fillLevel} ${styles[colour]} ${wavy ? styles.wavy : ''}`}
              style={
                isDeterminate
                  ? ({
                      '--progress': `${animatedPercentage}%`,
                    } as CSSProperties)
                  : undefined
              }
            />
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'circular') {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset =
      circumference - ((animatedPercentage ?? 0) / 100) * circumference;
    return (
      <div ref={progressRef} className={styles.circularContainer}>
        {label && <span className={styles.circularLabel}>{label}</span>}
        <div
          className={styles.circularProgress}
          role="progressbar"
          aria-label={accessibleLabel}
          aria-valuemin={0}
          aria-valuemax={max}
          {...(isDeterminate ? { 'aria-valuenow': value } : {})}
        >
          <svg
            className={styles.circularSvg}
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <circle
              className={styles.circularTrack}
              cx="50"
              cy="50"
              r={radius}
            />
            <circle
              className={`${styles.circularBar} ${styles[colour]} ${!isDeterminate ? styles.circularIndeterminate : ''}`}
              cx="50"
              cy="50"
              r={radius}
              style={
                isDeterminate
                  ? ({
                      '--circumference': circumference,
                      '--offset': offset,
                    } as CSSProperties)
                  : undefined
              }
            />
          </svg>
          {showValue && isDeterminate && (
            <span className={styles.circularValue}>
              {Math.round(percentage ?? 0)}%
            </span>
          )}
        </div>
      </div>
    );
  }
  return (
    <div
      ref={progressRef}
      className={`${styles.container} ${
        size === 'compact' ? styles.compact : ''
      }`}
    >
      {label && (
        <div className={styles.label}>
          <span>{label}</span>
          {showValue && isDeterminate && (
            <span>{Math.round(percentage ?? 0)}%</span>
          )}
        </div>
      )}
      <div
        className={styles.progress}
        role="progressbar"
        aria-label={accessibleLabel}
        aria-valuemin={0}
        aria-valuemax={max}
        {...(isDeterminate ? { 'aria-valuenow': value } : {})}
      >
        <div
          className={`${styles.bar} ${styles[colour]} ${wavy ? styles.wavy : ''} ${!isDeterminate ? styles.indeterminate : ''}`}
          style={
            isDeterminate
              ? ({ '--progress': `${animatedPercentage}%` } as CSSProperties)
              : undefined
          }
        />
      </div>
    </div>
  );
};
export default ProgressIndicator;
