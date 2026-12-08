import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './Tab.module.css';

type TabsOrientation = 'horizontal' | 'vertical';

type Tab = {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
};

type TabsProps = {
  tabs: Tab[];
  orientation?: TabsOrientation;
  onTabChange?: (tabId: string) => void;
};

export function Tabs({
  tabs,
  orientation = 'horizontal',
  onTabChange,
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(() =>
    Math.max(
      0,
      tabs.findIndex((tab) => !tab.disabled),
    ),
  );
  const [showRightFade, setShowRightFade] = useState(false);

  const tabsId = useId();

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabListRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScroll = useRef(false);

  const enabledTabIndexes = tabs
    .map((tab, index) => (tab.disabled ? -1 : index))
    .filter((index) => index !== -1);

  const currentActiveTab = enabledTabIndexes.includes(activeTab)
    ? activeTab
    : (enabledTabIndexes[0] ?? -1);

  useEffect(() => {
    const tabList = tabListRef.current;

    if (tabList === null || orientation !== 'horizontal') {
      setShowRightFade(false);
      return;
    }

    function updateRightFade(element: HTMLDivElement) {
      const hasOverflow = element.scrollWidth > element.clientWidth + 1;

      const hasMoreContent =
        element.scrollLeft + element.clientWidth < element.scrollWidth - 1;

      setShowRightFade(hasOverflow && hasMoreContent);
    }

    const handleScroll = () => {
      if (isProgrammaticScroll.current) {
        return;
      }

      updateRightFade(tabList);
    };

    handleScroll();

    tabList.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    window.addEventListener('resize', handleScroll);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleScroll)
        : null;

    resizeObserver?.observe(tabList);

    Array.from(tabList.children).forEach((child) => {
      resizeObserver?.observe(child);
    });

    return () => {
      tabList.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      resizeObserver?.disconnect();
    };
  }, [orientation, tabs.length]);

  function focusTab(index: number) {
    const tab = tabs[index];

    if (!tab || tab.disabled) {
      return;
    }

    selectTab(index);
    tabRefs.current[index]?.focus();

    scrollTabIntoView(index);
  }

  function scrollTabIntoView(index: number) {
    const tabList = tabListRef.current;
    const tab = tabRefs.current[index];

    if (!tabList || !tab) {
      return;
    }

    const tabListRect = tabList.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();

    let scrollAmount = 0;

    if (tabRect.right > tabListRect.right) {
      scrollAmount = tabRect.right - tabListRect.right;
    } else if (tabRect.left < tabListRect.left) {
      scrollAmount = tabRect.left - tabListRect.left;
    }

    function checkLastTabVisibility() {
      const lastTab = tabRefs.current[tabs.length - 1];

      if (!lastTab || !tabList) {
        return;
      }

      const listRect = tabList.getBoundingClientRect();
      const lastTabRect = lastTab.getBoundingClientRect();

      const isLastTabVisible = lastTabRect.right <= listRect.right + 1;

      if (isLastTabVisible) {
        setShowRightFade(false);
      } else {
        updateFadeAfterScroll();
      }
    }

    if (scrollAmount !== 0) {
      isProgrammaticScroll.current = true;

      tabList.addEventListener(
        'scrollend',
        () => {
          isProgrammaticScroll.current = false;
          checkLastTabVisibility();
        },
        { once: true },
      );

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      tabList.scrollBy({
        left: scrollAmount,
        behavior: prefersReducedMotion ? 'instant' : 'smooth',
      });
    } else {
      // Also check when no scrolling is necessary.
      checkLastTabVisibility();
    }
  }

  function selectTab(index: number) {
    const tab = tabs[index];

    if (!tab || tab.disabled) {
      return;
    }

    setActiveTab(index);
    onTabChange?.(tab.id);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const isHorizontal = orientation === 'horizontal';

    switch (event.key) {
      case 'ArrowRight':
        if (!isHorizontal) {
          return;
        }

        event.preventDefault();
        focusTab(getNextTabIndex(index, 1) ?? index);
        break;

      case 'ArrowLeft':
        if (!isHorizontal) {
          return;
        }

        event.preventDefault();
        focusTab(getNextTabIndex(index, -1) ?? index);
        break;

      case 'ArrowDown':
        if (isHorizontal) {
          return;
        }

        event.preventDefault();
        focusTab(getNextTabIndex(index, 1) ?? index);
        break;

      case 'ArrowUp':
        if (isHorizontal) {
          return;
        }

        event.preventDefault();
        focusTab(getNextTabIndex(index, -1) ?? index);
        break;

      case 'Home':
        event.preventDefault();

        if (enabledTabIndexes.length > 0) {
          focusTab(enabledTabIndexes[0]);
        }

        break;

      case 'End':
        event.preventDefault();

        if (enabledTabIndexes.length > 0) {
          focusTab(enabledTabIndexes[enabledTabIndexes.length - 1]);
        }

        break;

      default:
        break;
    }
  }

  function getNextTabIndex(
    currentIndex: number,
    direction: 1 | -1,
  ): number | null {
    if (enabledTabIndexes.length === 0) {
      return null;
    }

    const currentPosition = enabledTabIndexes.indexOf(currentIndex);

    if (currentPosition === -1) {
      return null;
    }

    const nextPosition =
      (currentPosition + direction + enabledTabIndexes.length) %
      enabledTabIndexes.length;

    return enabledTabIndexes[nextPosition];
  }

  function updateFadeAfterScroll() {
    const tabList = tabListRef.current;

    if (!tabList) {
      return;
    }

    const hasMoreContent =
      tabList.scrollLeft + tabList.clientWidth < tabList.scrollWidth - 1;

    setShowRightFade(hasMoreContent);
  }

  return (
    <div
      className={`${styles.tabs} ${
        orientation === 'vertical' ? styles.vertical : styles.horizontal
      }`}
    >
      <div
        className={`${styles.tabListContainer} ${
          showRightFade ? styles.showRightFade : ''
        }`}
      >
        <div
          ref={tabListRef}
          role="tablist"
          aria-orientation={orientation}
          className={styles.tabList}
        >
          {tabs.map((tab, index) => {
            const tabId = `${tabsId}-tab-${tab.id}`;
            const panelId = `${tabsId}-panel-${tab.id}`;

            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={currentActiveTab === index}
                aria-controls={panelId}
                tabIndex={currentActiveTab === index ? 0 : -1}
                disabled={tab.disabled}
                className={styles.tab}
                onClick={() => {
                  selectTab(index);
                  scrollTabIntoView(index);
                }}
                onKeyDown={(event) => {
                  handleKeyDown(event, index);
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {tabs.map((tab, index) => {
        const tabId = `${tabsId}-tab-${tab.id}`;
        const panelId = `${tabsId}-panel-${tab.id}`;

        return (
          <div
            key={tab.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            tabIndex={0}
            hidden={currentActiveTab !== index}
            className={styles.tabPanel}
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}
