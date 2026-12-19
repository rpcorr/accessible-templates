import { DonutChart } from '..';

import { Tabs } from '../../../../ContentFeedback/Tab';
import {
  browserUsage,
  monthlyBudgetBreakdown,
  supportRequestsByChannel,
} from '../../../../../data/chartExampleData';

export function DonutChartExamples() {
  return (
    <div>
      <h3>Examples</h3>

      <Tabs
        tabs={[
          {
            id: 'standard',
            label: 'Standard',
            content: (
              <div className="stack">
                <div>
                  <h4>Standard Donut Chart</h4>
                  <p>
                    A donut chart displays each category as a proportion of the
                    total, with a central space that distinguishes it from a pie
                    chart.
                  </p>

                  <DonutChart
                    title="Browser Usage"
                    description="Example distribution of browser usage."
                    data={browserUsage}
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'exploded',
            label: 'Exploded',
            content: (
              <div className="stack">
                <div>
                  <h4>Exploded Donut Chart</h4>
                  <p>
                    The exploded variant separates slices slightly to help
                    distinguish the categories.
                  </p>

                  <DonutChart
                    title="Monthly Budget"
                    description="Example monthly expenses by category."
                    data={monthlyBudgetBreakdown}
                    exploded
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'animated',
            label: 'Animated',
            content: (
              <div className="stack">
                <div>
                  <h4>Animated Donut Chart</h4>
                  <p>
                    The animated variant fades in the chart segments while
                    smoothly rotating the donut into its normal position when it
                    enters the viewport. The animation respects reduced-motion
                    preferences.
                  </p>

                  <DonutChart
                    title="Monthly Spending"
                    description="Example distribution of monthly spending by category."
                    data={monthlyBudgetBreakdown}
                    animateOnView
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'staggered',
            label: 'Staggered',
            content: (
              <div className="stack">
                <div>
                  <h4>Staggered Donut Chart</h4>
                  <p>
                    Each segment fades in individually in a clockwise sequence
                    as the chart enters the viewport. The animation respects
                    reduced-motion preferences.
                  </p>

                  <DonutChart
                    title="Monthly Spending"
                    description="Example distribution of monthly spending by category."
                    data={monthlyBudgetBreakdown}
                    animateOnView
                    animationType="stagger"
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'staggered-exploded',
            label: 'Staggered & Exploded',
            content: (
              <div className="stack">
                <div>
                  <h4>Staggered and Exploded Donut Chart</h4>
                  <p>
                    This variant combines the exploded layout with a staggered
                    entrance animation. Each separated segment fades in
                    individually in a clockwise sequence as the chart enters the
                    viewport. The animation respects reduced-motion preferences.
                  </p>

                  <DonutChart
                    title="Monthly Spending"
                    description="Example monthly spending by category, with separated segments."
                    data={monthlyBudgetBreakdown}
                    exploded
                    animateOnView
                    animationType="stagger"
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'zero-value',
            label: 'Zero-Value',
            content: (
              <div className="stack">
                <div>
                  <h4>Zero-Value Data</h4>
                  <p>
                    When all values are zero, the chart displays an empty state
                    rather than presenting misleading proportions.
                  </p>

                  <DonutChart
                    title="Category Distribution"
                    description="An example where no category has a positive value."
                    data={supportRequestsByChannel}
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'empty-dataset',
            label: 'Empty Dataset',
            content: (
              <div className="stack">
                <div>
                  <h4>Empty Dataset</h4>
                  <p>
                    An empty dataset demonstrates how the component handles the
                    absence of category data.
                  </p>

                  <DonutChart
                    title="No Data Available"
                    description="There are currently no categories to display."
                    data={[]}
                  />
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

export default DonutChartExamples;
