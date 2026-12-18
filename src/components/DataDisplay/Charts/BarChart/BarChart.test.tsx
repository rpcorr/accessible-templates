import { act, render, screen, within } from '@testing-library/react';
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { BarChart } from './BarChart';

import type { BarChartData } from './BarChart';

const mockData: BarChartData[] = [
  { label: 'January', value: 25 },
  { label: 'February', value: 40 },
  { label: 'March', value: 65 },
];

const datasets = [
  { label: '2025', values: [650, 480, 290] },
  { label: '2026', values: [820, 540, 360] },
];

const originalMatchMedia = window.matchMedia;

const mockObserve = vi.fn();
const mockDisconnect = vi.fn();

const originalIntersectionObserver = globalThis.IntersectionObserver;

let mockIntersectionCallback: IntersectionObserverCallback | undefined;
let mockPrefersReducedMotion = false;
let mockMediaQueryChangeHandler:
  | ((event: MediaQueryListEvent) => void)
  | undefined;

beforeAll(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: mockPrefersReducedMotion,
    media: query,
    onchange: null,
    addEventListener: vi.fn(
      (_event: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === 'function') {
          mockMediaQueryChangeHandler = listener as (
            event: MediaQueryListEvent,
          ) => void;
        }
      },
    ),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

  globalThis.IntersectionObserver = class {
    root = null;
    rootMargin = '';
    scrollMargin = '';
    thresholds: number[] = [];

    observe = mockObserve;
    unobserve = vi.fn();
    disconnect = mockDisconnect;
    takeRecords = vi.fn(() => []);

    constructor(callback: IntersectionObserverCallback) {
      mockIntersectionCallback = callback;
    }
  };
});

beforeEach(() => {
  vi.clearAllMocks();
  mockIntersectionCallback = undefined;
  mockPrefersReducedMotion = false;
  mockMediaQueryChangeHandler = undefined;
});

afterAll(() => {
  window.matchMedia = originalMatchMedia;
  globalThis.IntersectionObserver = originalIntersectionObserver;
});

describe('BarChart', () => {
  it('renders the chart title', () => {
    render(<BarChart title="Monthly Sales" data={mockData} />);

    expect(
      screen.getByRole('heading', { name: 'Monthly Sales' }),
    ).toBeInTheDocument();
  });

  it('renders the chart description when provided', () => {
    render(
      <BarChart
        title="Monthly Sales"
        description="Sales totals for each month."
        data={mockData}
      />,
    );

    expect(
      screen.getByText('Sales totals for each month.'),
    ).toBeInTheDocument();
  });

  it('renders all category labels', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} />,
    );

    const chart = container.querySelector('[class*="chart"]');

    expect(chart).not.toBeNull();

    const chartContent = within(chart as HTMLElement);

    expect(chartContent.getByText('January')).toBeInTheDocument();
    expect(chartContent.getByText('February')).toBeInTheDocument();
    expect(chartContent.getByText('March')).toBeInTheDocument();
  });

  it('renders all data values', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} />,
    );

    const chart = container.querySelector('[class*="chart"]');

    expect(chart).not.toBeNull();

    const chartContent = within(chart as HTMLElement);

    expect(chartContent.getByText('25')).toBeInTheDocument();
    expect(chartContent.getByText('40')).toBeInTheDocument();
    expect(chartContent.getByText('65')).toBeInTheDocument();
  });

  it('renders the value label when provided', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} valueLabel="sales" />,
    );

    const chart = container.querySelector('[class*="chart"]');

    expect(chart).not.toBeNull();

    const chartContent = within(chart as HTMLElement);

    expect(chartContent.getByText('25 sales')).toBeInTheDocument();
    expect(chartContent.getByText('40 sales')).toBeInTheDocument();
    expect(chartContent.getByText('65 sales')).toBeInTheDocument();
  });

  it('renders without data', () => {
    render(<BarChart title="Monthly Sales" data={[]} />);

    expect(
      screen.getByRole('heading', { name: 'Monthly Sales' }),
    ).toBeInTheDocument();
  });

  it('renders zero values', () => {
    const zeroData: BarChartData[] = [
      { label: 'January', value: 0 },
      { label: 'February', value: 0 },
    ];

    const { container } = render(
      <BarChart title="Monthly Sales" data={zeroData} />,
    );

    const chart = container.querySelector('[class*="chart"]');

    expect(chart).not.toBeNull();

    const chartContent = within(chart as HTMLElement);

    expect(chartContent.getAllByText('0')).toHaveLength(2);
  });

  it('applies a custom class name', () => {
    const { container } = render(
      <BarChart
        title="Monthly Sales"
        data={mockData}
        className="custom-chart"
      />,
    );

    expect(container.querySelector('figure')).toHaveClass('custom-chart');
  });

  it('renders an accessible data table with category labels and values', () => {
    render(<BarChart title="Monthly Sales" data={mockData} />);

    const table = screen.getByRole('table', {
      name: 'Monthly Sales data',
    });

    expect(table).toBeInTheDocument();

    const tableContent = within(table);

    expect(
      tableContent.getByRole('columnheader', { name: 'Category' }),
    ).toBeInTheDocument();

    expect(
      tableContent.getByRole('columnheader', { name: 'Value' }),
    ).toBeInTheDocument();

    expect(
      tableContent.getByRole('rowheader', { name: 'January' }),
    ).toBeInTheDocument();

    expect(tableContent.getByRole('cell', { name: '25' })).toBeInTheDocument();

    expect(
      tableContent.getByRole('rowheader', { name: 'February' }),
    ).toBeInTheDocument();

    expect(tableContent.getByRole('cell', { name: '40' })).toBeInTheDocument();

    expect(
      tableContent.getByRole('rowheader', { name: 'March' }),
    ).toBeInTheDocument();

    expect(tableContent.getByRole('cell', { name: '65' })).toBeInTheDocument();
  });

  it('renders an accessible data table for grouped datasets', () => {
    render(
      <BarChart title="Website Visits" data={mockData} datasets={datasets} />,
    );

    const table = screen.getByRole('table', {
      name: 'Website Visits data',
    });

    const tableContent = within(table);

    expect(
      tableContent.getByRole('columnheader', { name: '2025' }),
    ).toBeInTheDocument();

    expect(
      tableContent.getByRole('columnheader', { name: '2026' }),
    ).toBeInTheDocument();

    expect(
      tableContent.getByRole('rowheader', { name: 'January' }),
    ).toBeInTheDocument();

    expect(tableContent.getByRole('cell', { name: '650' })).toBeInTheDocument();

    expect(tableContent.getByRole('cell', { name: '820' })).toBeInTheDocument();
  });

  it('renders with horizontal orientation when specified', () => {
    render(
      <BarChart
        title="Monthly Sales"
        data={mockData}
        orientation="horizontal"
      />,
    );

    const figure = screen.getByRole('figure', {
      name: 'Monthly Sales',
    });

    expect(figure).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('renders grid lines when showGridLines is enabled', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} showGridLines />,
    );

    expect(container.querySelector('[class*="gridLines"]')).toBeInTheDocument();
  });

  it('associates the description with the chart figure', () => {
    render(
      <BarChart
        title="Monthly Sales"
        data={mockData}
        description="Sales figures for the first quarter."
      />,
    );

    const figure = screen.getByRole('figure', {
      name: 'Monthly Sales',
    });

    const description = screen.getByText(
      'Sales figures for the first quarter.',
    );

    expect(figure).toHaveAttribute(
      'aria-describedby',
      description.getAttribute('id'),
    );
  });

  it('uses the custom value label as the data table column heading', () => {
    render(
      <BarChart
        title="Monthly Sales"
        data={mockData}
        valueLabel="Revenue ($)"
      />,
    );

    const table = screen.getByRole('table', {
      name: 'Monthly Sales data',
    });

    expect(
      within(table).getByRole('columnheader', {
        name: 'Revenue ($)',
      }),
    ).toBeInTheDocument();
  });

  it('uses vertical orientation by default', () => {
    render(<BarChart title="Monthly Sales" data={mockData} />);

    const figure = screen.getByRole('figure', {
      name: 'Monthly Sales',
    });

    expect(figure).toHaveAttribute('data-orientation', 'vertical');
  });

  it('renders grouped dataset values in the correct category rows', () => {
    render(
      <BarChart title="Website Visits" data={mockData} datasets={datasets} />,
    );

    const table = screen.getByRole('table', {
      name: 'Website Visits data',
    });

    const januaryRow = within(table).getByRole('row', {
      name: /January/,
    });

    expect(
      within(januaryRow).getByRole('cell', { name: '650' }),
    ).toBeInTheDocument();

    expect(
      within(januaryRow).getByRole('cell', { name: '820' }),
    ).toBeInTheDocument();
  });

  it('displays bars immediately when animateOnView is disabled by default', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} />,
    );

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(3);

    mockData.forEach((item, index) => {
      const expectedHeight = `${(item.value / 65) * 100}%`;

      expect(bars[index]).toHaveStyle({
        height: expectedHeight,
      });
    });
  });

  it('starts bars at zero when animateOnView is enabled', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} animateOnView />,
    );

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(3);

    bars.forEach((bar) => {
      expect(bar).toHaveStyle({ height: '0%' });
    });

    expect(mockObserve).toHaveBeenCalled();
  });

  it('animates bars when the chart enters the viewport', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} animateOnView />,
    );

    expect(mockIntersectionCallback).toBeDefined();

    act(() => {
      mockIntersectionCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    expect(bars[0]).toHaveStyle({ height: '38.46153846153847%' });
    expect(bars[1]).toHaveStyle({ height: '61.53846153846154%' });
    expect(bars[2]).toHaveStyle({ height: '100%' });

    expect(mockDisconnect).toHaveBeenCalled();
  });

  it('disconnects the observer after the chart enters the viewport', () => {
    render(<BarChart title="Monthly Sales" data={mockData} animateOnView />);

    act(() => {
      mockIntersectionCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(mockDisconnect).toHaveBeenCalled();
  });

  it('animates horizontal bars when the chart enters the viewport', () => {
    const { container } = render(
      <BarChart
        title="Monthly Sales"
        data={mockData}
        orientation="horizontal"
        animateOnView
      />,
    );

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(3);

    bars.forEach((bar) => {
      expect(bar).toHaveStyle({ '--bar-width': '0%' });
    });

    act(() => {
      mockIntersectionCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(bars[0]).toHaveStyle({
      '--bar-width': '38.46153846153847%',
    });
    expect(bars[1]).toHaveStyle({
      '--bar-width': '61.53846153846154%',
    });
    expect(bars[2]).toHaveStyle({
      '--bar-width': '100%',
    });
  });

  it('displays final bar values immediately when reduced motion is preferred', () => {
    mockPrefersReducedMotion = true;

    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} animateOnView />,
    );

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(3);

    expect(bars[0]).toHaveStyle({
      height: '38.46153846153847%',
    });
    expect(bars[1]).toHaveStyle({
      height: '61.53846153846154%',
    });
    expect(bars[2]).toHaveStyle({
      height: '100%',
    });

    expect(mockObserve).not.toHaveBeenCalled();
  });

  it('updates bars when reduced-motion preference changes to enabled', () => {
    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} animateOnView />,
    );

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    // Initially, bars should start at zero.
    bars.forEach((bar) => {
      expect(bar).toHaveStyle({ height: '0%' });
    });

    expect(mockMediaQueryChangeHandler).toBeDefined();

    // Simulate the user enabling reduced motion.
    mockPrefersReducedMotion = true;

    act(() => {
      mockMediaQueryChangeHandler?.({
        matches: true,
        media: '(prefers-reduced-motion: reduce)',
      } as MediaQueryListEvent);
    });

    // Bars should immediately display their final values.
    expect(bars[0]).toHaveStyle({
      height: '38.46153846153847%',
    });
    expect(bars[1]).toHaveStyle({
      height: '61.53846153846154%',
    });
    expect(bars[2]).toHaveStyle({
      height: '100%',
    });
  });

  it('waits for viewport entry when reduced-motion preference changes to disabled', () => {
    mockPrefersReducedMotion = true;

    const { container } = render(
      <BarChart title="Monthly Sales" data={mockData} animateOnView />,
    );

    const bars = container.querySelectorAll(
      '[class*="barArea"] > [class*="bar"]',
    );

    // Initially, reduced motion means final values are displayed.
    expect(bars[0]).toHaveStyle({
      height: '38.46153846153847%',
    });

    // Simulate the user disabling reduced motion.
    mockPrefersReducedMotion = false;

    act(() => {
      mockMediaQueryChangeHandler?.({
        matches: false,
        media: '(prefers-reduced-motion: reduce)',
      } as MediaQueryListEvent);
    });

    // Bars should return to zero until the chart enters the viewport.
    bars.forEach((bar) => {
      expect(bar).toHaveStyle({ height: '0%' });
    });

    expect(mockObserve).toHaveBeenCalled();
  });

  it('disconnects the observer when the chart unmounts', () => {
    const { unmount } = render(
      <BarChart title="Monthly Sales" data={mockData} animateOnView />,
    );

    expect(mockObserve).toHaveBeenCalled();

    unmount();

    expect(mockDisconnect).toHaveBeenCalled();
  });

  it('exposes actual data values in the accessible table before animation', () => {
    render(<BarChart title="Monthly Sales" data={mockData} animateOnView />);

    const table = screen.getByRole('table', {
      name: 'Monthly Sales data',
    });

    expect(within(table).getByText('January')).toBeInTheDocument();
    expect(within(table).getByText('25')).toBeInTheDocument();

    expect(within(table).getByText('February')).toBeInTheDocument();
    expect(within(table).getByText('40')).toBeInTheDocument();

    expect(within(table).getByText('March')).toBeInTheDocument();
    expect(within(table).getByText('65')).toBeInTheDocument();
  });

  it('preserves accessible chart labelling when animation is enabled', () => {
    render(
      <BarChart
        title="Monthly Sales"
        description="Sales performance for the first quarter."
        data={mockData}
        animateOnView
      />,
    );

    const chart = screen.getByRole('figure', {
      name: 'Monthly Sales',
    });

    expect(chart).toBeInTheDocument();

    expect(chart).toHaveAccessibleDescription(
      'Sales performance for the first quarter.',
    );
  });

  it('animates grouped dataset bars when the chart enters the viewport', () => {
    const { container } = render(
      <BarChart
        title="Annual Sales"
        data={mockData}
        datasets={datasets}
        animateOnView
      />,
    );

    const bars = container.querySelectorAll(
      '[class*="barSeries"] [class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(6);

    bars.forEach((bar) => {
      expect(bar).toHaveStyle({ height: '0%' });
    });

    act(() => {
      mockIntersectionCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(bars[0]).toHaveStyle({ height: '79.26829268292683%' });
    expect(bars[1]).toHaveStyle({ height: '100%' });
    expect(bars[2]).toHaveStyle({ height: '58.536585365853654%' });
    expect(bars[3]).toHaveStyle({ height: '65.85365853658537%' });
    expect(bars[4]).toHaveStyle({ height: '35.36585365853659%' });
    expect(bars[5]).toHaveStyle({ height: '43.90243902439025%' });
  });

  it('displays grouped dataset values immediately when reduced motion is preferred', () => {
    mockPrefersReducedMotion = true;

    const { container } = render(
      <BarChart
        title="Annual Sales"
        data={mockData}
        datasets={datasets}
        animateOnView
      />,
    );

    const bars = container.querySelectorAll(
      '[class*="barSeries"] [class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(6);

    expect(bars[0]).toHaveStyle({ height: '79.26829268292683%' });
    expect(bars[1]).toHaveStyle({ height: '100%' });
    expect(bars[2]).toHaveStyle({ height: '58.536585365853654%' });
    expect(bars[3]).toHaveStyle({ height: '65.85365853658537%' });
    expect(bars[4]).toHaveStyle({ height: '35.36585365853659%' });
    expect(bars[5]).toHaveStyle({ height: '43.90243902439025%' });
  });

  it('exposes grouped dataset values in the accessible table before animation', () => {
    const { container } = render(
      <BarChart
        title="Annual Sales"
        data={mockData}
        datasets={datasets}
        animateOnView
      />,
    );

    const bars = container.querySelectorAll(
      '[class*="barSeries"] [class*="barArea"] > [class*="bar"]',
    );

    expect(bars).toHaveLength(6);

    bars.forEach((bar) => {
      expect(bar).toHaveStyle({ height: '0%' });
    });

    const table = screen.getByRole('table');

    expect(within(table).getByText('650')).toBeInTheDocument();
    expect(within(table).getByText('820')).toBeInTheDocument();
    expect(within(table).getByText('480')).toBeInTheDocument();
    expect(within(table).getByText('540')).toBeInTheDocument();
    expect(within(table).getByText('290')).toBeInTheDocument();
    expect(within(table).getByText('360')).toBeInTheDocument();
  });
});
