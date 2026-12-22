import { useId, useState } from 'react';

import styles from './FinancialDashboardExamples.module.css';

import { Tabs } from '../../../components/ContentFeedback/Tab';
import ProgressIndicator from '../../../components/ContentFeedback/ProgressIndicator/ProgressIndicator';

import { BarChart } from '../../../components/DataDisplay/Charts/BarChart';
import { DonutChart } from '../../../components/DataDisplay/Charts/DonutChart';
import { LineChart } from '../../../components/DataDisplay/Charts/LineChart';

import { Table } from '../../../components/DataDisplay/Table/Table';
import type {
  TableColumn,
  TableSortDirection,
} from '../../../components/DataDisplay/Table/Table';

import {
  accountBalances,
  monthlyFinancials,
  spendingCategories,
  savingsHistory,
  savingsGoals,
  transactions,
  budgets,
} from '../../../data/financialDashboard';

import type { Transaction } from '../../../data/financialDashboard';

const currencyFormatter = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  maximumFractionDigits: 2,
});

function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function FinancialDashboardExamples() {
  const idPrefix = useId().replace(/:/g, '');

  const [transactionSort, setTransactionSort] = useState<{
    key: keyof Transaction;
    direction: TableSortDirection;
  }>({
    key: 'date',
    direction: 'descending',
  });

  const totalAccountBalance = accountBalances.reduce(
    (total, account) => total + account.balance,
    0,
  );

  const latestFinancials = monthlyFinancials[monthlyFinancials.length - 1] ?? {
    month: 'November',
    income: 0,
    expenses: 0,
  };

  const savingsGoal = savingsGoals[0] ?? {
    id: 'default-goal',
    name: 'Savings Goal',
    currentAmount: 0,
    targetAmount: 0,
    targetDate: '',
  };

  const transactionColumns: TableColumn<Transaction>[] = [
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      sortValue: (row) => row.date,
      render: (row) =>
        new Intl.DateTimeFormat('en-CA', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }).format(new Date(`${row.date}T00:00:00`)),
    },
    {
      key: 'description',
      header: 'Description',
      sortable: true,
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      align: 'right',
      sortValue: (row) => row.amount,
      render: (row) =>
        `${row.type === 'income' ? '+' : '−'}${formatCurrency(row.amount)}`,
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (row) => (row.type === 'income' ? 'Income' : 'Expense'),
    },
    {
      key: 'reviewed',
      header: 'Status',
      sortable: true,
      sortValue: (row) => (row.reviewed ? 1 : 0),
      render: (row) => (row.reviewed ? 'Reviewed' : 'Not reviewed'),
    },
  ];

  const overviewContent = (
    <section
      className={styles.overview}
      aria-labelledby={`${idPrefix}-overview-heading`}
    >
      <h3 id={`${idPrefix}-overview-heading`}>Financial Overview</h3>

      <p>
        A summary of your accounts, monthly finances, spending, and savings
        progress.
      </p>

      <div className={styles.summaryGrid}>
        <article className={styles.summaryCard}>
          <h4>Total account balance</h4>
          <p className={styles.summaryValue}>
            {formatCurrency(totalAccountBalance)}
          </p>
          <p>Across all accounts</p>
        </article>

        <article className={styles.summaryCard}>
          <h4>Monthly income</h4>
          <p className={styles.summaryValue}>
            {formatCurrency(latestFinancials.income)}
          </p>
          <p>{latestFinancials.month} income</p>
        </article>

        <article className={styles.summaryCard}>
          <h4>Monthly expenses</h4>
          <p className={styles.summaryValue}>
            {formatCurrency(latestFinancials.expenses)}
          </p>
          <p>{latestFinancials.month} expenses</p>
        </article>

        <article className={styles.summaryCard}>
          <h4>Remaining income</h4>
          <p className={styles.summaryValue}>
            {formatCurrency(
              latestFinancials.income - latestFinancials.expenses,
            )}
          </p>
          <p>Income after expenses</p>
        </article>
      </div>

      <div className={styles.chartsGrid}>
        {/* Left column: spans two rows */}
        <section
          className={`${styles.chartCard} ${styles.incomeChart}`}
          aria-labelledby={`${idPrefix}-income-heading`}
        >
          <h4 id={`${idPrefix}-income-heading`}>Monthly Income and Expenses</h4>

          <BarChart
            title="Monthly Income and Expenses"
            description="A comparison of monthly income and expenses from June through November."
            data={monthlyFinancials.map((item) => ({
              label: item.month,
              value: item.income,
            }))}
            datasets={[
              {
                label: 'Income',
                values: monthlyFinancials.map((item) => item.income),
              },
              {
                label: 'Expenses',
                values: monthlyFinancials.map((item) => item.expenses),
              },
            ]}
            valueLabel="CAD"
            animateOnView
          />
        </section>

        {/* Right column: first row */}
        <section
          className={styles.chartCard}
          aria-labelledby={`${idPrefix}-spending-heading`}
        >
          <h4 id={`${idPrefix}-spending-heading`}>Spending Breakdown</h4>

          <DonutChart
            title="November Spending Breakdown"
            description="A breakdown of November expenses by spending category."
            data={spendingCategories}
            animateOnView
            animationType="stagger"
          />
        </section>

        {/* Right column: second row */}
        <section
          className={styles.goalCard}
          aria-labelledby={`${idPrefix}-emergency-heading`}
        >
          <h4 id={`${idPrefix}-emergency-heading`}>Emergency Fund</h4>

          <p>
            {formatCurrency(savingsGoal.currentAmount)} saved toward a goal of{' '}
            {formatCurrency(savingsGoal.targetAmount)}.
          </p>

          <ProgressIndicator
            label="Emergency fund progress"
            value={Math.min(
              savingsGoal.currentAmount,
              savingsGoal.targetAmount,
            )}
            max={savingsGoal.targetAmount}
            variant="circular"
            colour="success"
            showValue
            animateOnView
          />
        </section>
      </div>

      {/* Full-width Savings History */}
      <section
        className={styles.chartCard}
        aria-labelledby={`${idPrefix}-savings-heading`}
      >
        <h4 id={`${idPrefix}-savings-heading`}>Savings History</h4>

        <LineChart
          title="Savings Balance Over Time"
          description="The savings balance increased from June through November."
          data={savingsHistory.map((item) => ({
            label: item.month,
            value: item.balance,
          }))}
          valueLabel="CAD"
          animateOnView
        />
      </section>
    </section>
  );

  const transactionsContent = (
    <section
      className={styles.overview}
      aria-labelledby={`${idPrefix}-transactions-heading`}
    >
      <h3 id={`${idPrefix}-transactions-heading`}>Transactions</h3>

      <p>
        Review your recent income and expenses, including transaction dates,
        categories, amounts, and review status.
      </p>

      <Table
        caption="November 2026 transactions"
        columns={transactionColumns}
        data={transactions}
        getRowKey={(row) => row.id}
        variant="striped"
        sortState={transactionSort}
        onSortChange={(key, direction) =>
          setTransactionSort({ key, direction })
        }
        emptyMessage="No transactions found."
      />
    </section>
  );

  const budgetsContent = (
    <section
      className={styles.overview}
      aria-labelledby={`${idPrefix}-budgets-heading`}
    >
      <h3 id={`${idPrefix}-budgets-heading`}>Monthly Budgets</h3>

      <p>
        Monitor spending across your monthly budget categories and see how much
        remains available in each category.
      </p>

      <div className={styles.budgetGrid}>
        {budgets.map((budget) => {
          const remaining = budget.limit - budget.spent;
          const progressValue = Math.min(budget.spent, budget.limit);
          const percentage =
            budget.limit > 0
              ? Math.min(Math.round((budget.spent / budget.limit) * 100), 100)
              : 0;

          return (
            <article className={styles.budgetCard} key={budget.id}>
              <h4>{budget.category}</h4>

              <div className={styles.budgetDetails}>
                <p>
                  <span>Spent:</span>
                  <strong>{formatCurrency(budget.spent)}</strong>
                </p>

                <p>
                  <span>Monthly limit:</span>
                  <strong>{formatCurrency(budget.limit)}</strong>
                </p>

                <p>
                  <span>
                    {remaining >= 0 ? 'Remaining:' : 'Over budget by:'}
                  </span>
                  <strong>{formatCurrency(Math.abs(remaining))}</strong>
                </p>
              </div>

              <ProgressIndicator
                label={`${budget.category} budget usage`}
                value={progressValue}
                max={budget.limit}
                variant="linear"
                showValue
                animateOnView
              />

              <p className={styles.budgetPercentage}>
                {percentage}% of budget used
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );

  const savingsContent = (
    <section
      className={styles.overview}
      aria-labelledby={`${idPrefix}-savings-heading`}
    >
      <h3 id={`${idPrefix}-savings-heading`}>Savings</h3>

      <p>
        Track your savings goals and monitor how your savings have grown over
        time.
      </p>

      <div className={styles.savingsGrid}>
        {savingsGoals.map((goal) => {
          const percentage =
            goal.targetAmount > 0
              ? Math.min(
                  Math.round((goal.currentAmount / goal.targetAmount) * 100),
                  100,
                )
              : 0;

          const remaining = goal.targetAmount - goal.currentAmount;

          return (
            <article className={styles.goalCard} key={goal.id}>
              <h4>{goal.name}</h4>

              <p>
                <strong>{formatCurrency(goal.currentAmount)}</strong> saved
                toward a goal of {formatCurrency(goal.targetAmount)}.
              </p>

              <ProgressIndicator
                label={`${goal.name} progress`}
                value={Math.min(goal.currentAmount, goal.targetAmount)}
                max={goal.targetAmount}
                variant="linear"
                colour="success"
                showValue
                animateOnView
              />

              <p>
                {remaining > 0
                  ? `${formatCurrency(remaining)} remaining to reach your goal.`
                  : 'Savings goal reached!'}
              </p>

              <p>
                <strong>Target date:</strong>{' '}
                {goal.targetDate
                  ? new Intl.DateTimeFormat('en-CA', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      timeZone: 'UTC',
                    }).format(new Date(`${goal.targetDate}T00:00:00Z`))
                  : 'Not specified'}
              </p>

              <p className={styles.budgetPercentage}>
                {percentage}% of savings goal reached
              </p>
            </article>
          );
        })}
      </div>

      <section
        className={styles.chartCard}
        aria-labelledby={`${idPrefix}-savings-history-heading`}
      >
        <h4 id={`${idPrefix}-savings-history-heading`}>Savings History</h4>

        <LineChart
          title="Savings Balance Over Time"
          description="The savings balance increased from June through November."
          data={savingsHistory.map((item) => ({
            label: item.month,
            value: item.balance,
          }))}
          valueLabel="CAD"
          animateOnView
        />
      </section>
    </section>
  );

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: overviewContent,
    },
    {
      id: 'transactions',
      label: 'Transactions',
      content: transactionsContent,
    },
    {
      id: 'budgets',
      label: 'Budgets',
      content: budgetsContent,
    },
    {
      id: 'savings',
      label: 'Savings',
      content: savingsContent,
    },
  ];

  return (
    <section className={styles.container}>
      <Tabs tabs={tabs} />
    </section>
  );
}

export default FinancialDashboardExamples;
