import { PageLayout } from '../../components/PageLayout/PageLayout';
import { FinancialDashboardExamples } from './Examples/FinancialDashboardExamples';

export function FinancialDashboardPage() {
  return (
    <PageLayout
      title="Financial Dashboard"
      parentLabel="Templates"
      parentHref="/templates"
    >
      <p>
        An example financial dashboard that combines account summaries,
        financial charts, transaction tables, budget tracking, and savings goals
        to help users understand and monitor their finances.
      </p>

      <p>
        <strong>Accessibility target:</strong> Designed and tested with WCAG 2.2
        Level AA accessibility requirements in mind.
      </p>

      <div className="stack">
        <h3>Components</h3>

        <p>
          Table, Tabs, Progress Indicator, Bar Chart, Donut Chart, Line Chart,
          and Toast.
        </p>

        <h3>Data sources</h3>

        <p>
          Account balances, monthly financial summaries, spending categories,
          savings history, transactions, budgets, and savings goals are provided
          through a separate data file and imported into the financial dashboard
          example.
        </p>

        <h3>Demonstrates</h3>

        <ul>
          <li>Presenting account balances and financial summaries.</li>
          <li>Comparing monthly income and expenses using a bar chart.</li>
          <li>Visualizing spending categories using a donut chart.</li>
          <li>Displaying savings trends over time using a line chart.</li>
          <li>
            Organizing financial information into separate tabbed sections.
          </li>
          <li>Displaying transactions in a sortable data table.</li>
          <li>Tracking monthly budgets using progress indicators.</li>
          <li>
            Monitoring savings goals and progress toward financial targets.
          </li>
          <li>
            Providing temporary feedback through toast notifications when users
            complete dashboard actions.
          </li>
          <li>
            Presenting chart information with accessible descriptions and
            equivalent textual data.
          </li>
          <li>
            Supporting keyboard navigation and accessible interaction throughout
            the dashboard.
          </li>
        </ul>
      </div>

      <h3>Financial Dashboard Example</h3>

      <FinancialDashboardExamples />
    </PageLayout>
  );
}

export default FinancialDashboardPage;
