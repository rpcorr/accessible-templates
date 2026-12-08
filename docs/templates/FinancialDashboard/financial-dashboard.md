# Financial Dashboard

## Overview

The Financial Dashboard demonstrates how to present personal financial information through accessible data visualizations, interactive tables, progress indicators, and tabbed navigation.

The template uses sample financial data to illustrate account balances, monthly income and expenses, spending categories, transactions, budgets, and savings goals.

It is built with React and TypeScript and is designed and tested with WCAG 2.2 Level AA accessibility requirements in mind.

## Components

- **Data Table:** Displays financial transactions in a structured table with sortable columns.
- **Tabs:** Organizes dashboard content into four sections: Overview, Transactions, Budgets, and Savings.
- **Progress Indicator:** Communicates progress toward savings goals and budget limits.
- **Bar Chart:** Compares financial values, including monthly income and expenses.
- **Donut Chart:** Visualizes spending distribution across categories.
- **Line Chart:** Displays financial trends over time.
- **Toast Notifications:** Provides temporary feedback messages for user interactions.

## Dashboard Sections

### Overview

Provides a summary of the user's financial position, including:

- Total account balance.
- Monthly income.
- Monthly expenses.
- Spending breakdown.
- Monthly income and expense comparisons.
- Savings progress.

### Transactions

Displays a list of financial transactions in a sortable data table.

Users can sort supported columns to organize and review transaction information.

### Budgets

Displays spending categories, allocated budget limits, current spending, and progress toward each budget limit.

Progress indicators help communicate how much of each budget has been used.

### Savings

Displays savings goals and progress toward reaching them, along with historical savings information.

## Accessibility Features

- Semantic HTML and appropriate document structure.
- Keyboard-accessible tab navigation.
- ARIA tab roles and associated tab panels.
- Visible keyboard focus indicators.
- Support for keyboard navigation using arrow keys, Home, and End.
- Respect for the user's reduced-motion preference when scrolling through tabs.
- Accessible, sortable data tables with appropriate table headings.
- Accessible progress indicators with descriptive labels and value attributes.
- Data alternatives for charts so financial information is available without relying on visual representations alone.
- Chart descriptions and accessible titles.
- Screen-reader-friendly chart data tables.
- Responsive layouts for different screen sizes.
- Toast notifications for communicating interaction feedback.

## Sample Data

The dashboard uses illustrative financial information, including:

| Financial Information | Sample Value |
| --------------------- | -----------: |
| Total Account Balance |      $12,450 |
| Monthly Income        |       $4,500 |
| Monthly Expenses      |       $2,150 |
| Savings Goal          |       $5,000 |
| Current Savings       |       $3,250 |

The figures are demonstration data and do not represent actual financial accounts.

## Technologies

- React
- TypeScript
- CSS Modules
- SVG and CSS-based data visualizations
- Vitest for component testing

## Purpose

This template demonstrates how financial information can be organized and communicated through interactive components while maintaining accessibility for keyboard users, screen-reader users, and people using different screen sizes or motion preferences.
