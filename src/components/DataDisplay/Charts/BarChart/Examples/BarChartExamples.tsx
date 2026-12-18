import { BarChart } from '..';

import {
  monthlySales,
  surveyResults,
  quarterlyRevenue,
  websiteTrafficSources,
  websiteVisitsByYear,
} from '../../../../../data/chartExampleData';

export default function BarChartExamples() {
  return (
    <div className="stack">
      <section className="stack">
        <h3>Basic Bar Chart</h3>

        <p>
          Compare values across categories using vertical bars and numerical
          labels.
        </p>

        <BarChart
          title="Monthly Sales"
          description="Sales totals for the first four months of the year."
          data={monthlySales}
          valueLabel="sales"
        />
      </section>

      <section className="stack">
        <h3>Bar Chart with Grid Lines</h3>

        <p>
          Display horizontal grid lines and a numerical axis to help users
          estimate and compare values across categories.
        </p>

        <BarChart
          title="Quarterly Revenue"
          description="Revenue totals across four quarters."
          data={quarterlyRevenue}
          valueLabel="revenue"
          showGridLines
        />
      </section>

      <section className="stack">
        <h3>Horizontal Bar Chart</h3>

        <p>
          Compare values using horizontal bars, with category labels on the left
          and numerical values beside each bar.
        </p>

        <BarChart
          title="Website Visits by Source"
          description="Number of visits attributed to each traffic source."
          data={websiteTrafficSources}
          valueLabel="visits"
          orientation="horizontal"
          showGridLines
        />
      </section>

      <section className="stack">
        <h3>Grouped Bar Chart</h3>

        <p>
          Compare website visits across two years, with side-by-side bars for
          each traffic source.
        </p>

        <BarChart
          title="Website Visits by Year"
          description="Compare website traffic sources across 2024, 2025, and 2026."
          data={websiteTrafficSources}
          datasets={websiteVisitsByYear}
          showGridLines
        />
      </section>

      <section className="stack">
        <h3>Website Visits</h3>

        <p>
          Display larger numerical values and compare different traffic sources.
        </p>

        <BarChart
          title="Website Visits by Source"
          description="Number of visits attributed to each traffic source."
          data={websiteTrafficSources}
          valueLabel="visits"
        />
      </section>

      <section className="stack">
        <h3>Survey Results</h3>

        <p>Compare response counts across satisfaction categories.</p>

        <BarChart
          title="Customer Satisfaction"
          description="Number of survey responses by satisfaction level."
          data={surveyResults}
          valueLabel="responses"
        />
      </section>

      <section className="stack">
        <h3>Zero Values</h3>

        <p>
          Ensure categories with zero values remain visible and clearly
          labelled.
        </p>

        <BarChart
          title="Monthly Registrations"
          description="Registration counts, including a month with no registrations."
          data={[
            { label: 'January', value: 12 },
            { label: 'February', value: 0 },
            { label: 'March', value: 18 },
            { label: 'April', value: 7 },
          ]}
          valueLabel="registrations"
        />
      </section>

      <section className="stack">
        <h3>Chart Without a Description</h3>

        <p>
          A chart can omit its optional description when its title provides
          sufficient context.
        </p>

        <BarChart
          title="Tasks Completed"
          data={[
            { label: 'Monday', value: 8 },
            { label: 'Tuesday', value: 12 },
            { label: 'Wednesday', value: 10 },
          ]}
        />
      </section>

      <section className="stack">
        <h3>Animate on View</h3>

        <p>
          Watch the bars animate from zero to their actual values when the
          charts enter the viewport. The animation runs once and respects
          reduced-motion preferences.
        </p>

        <BarChart
          title="Monthly Sales"
          description="Sales totals for the first four months of the year. Bars animate when the chart enters the viewport."
          data={monthlySales}
          valueLabel="sales"
          animateOnView
        />

        <BarChart
          title="Website Visits by Source"
          description="Compare website traffic sources using horizontal animated bars."
          data={websiteTrafficSources}
          valueLabel="visits"
          orientation="horizontal"
          showGridLines
          animateOnView
        />

        <BarChart
          title="Website Visits by Year"
          description="Compare website traffic sources across 2024, 2025, and 2026 using grouped animated bars."
          data={websiteTrafficSources}
          datasets={websiteVisitsByYear}
          showGridLines
          animateOnView
        />
      </section>
    </div>
  );
}
