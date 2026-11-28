# Search Results Template

## Overview

The Search Results template demonstrates how reusable accessible components can be combined to create a search and results interface. It allows users to search and filter resources, navigate through multiple pages of results, and receive feedback about loading states and search outcomes.

The template uses native HTML semantics and accessible interaction patterns, with a focus on keyboard accessibility, screen reader feedback, and focus management.

**Accessibility target:** Designed and tested with WCAG 2.2 Level AA accessibility requirements in mind.

## Components

The template combines the following reusable components:

- **Search Combobox:** Provides an interactive search field with suggestions and accessible input descriptions.
- **Pagination:** Allows users to navigate between pages of search results.
- **Breadcrumbs:** Provides navigational context and helps users understand their location within the site.
- **Status:** Communicates search progress, result counts, and completion messages to assistive technologies.
- **Loading Spinner:** Provides visual feedback while search results are being updated.

## Data Sources

Search resource data is maintained separately in:

`src/data/searchResults.ts`

Each resource includes a title, description, category, keywords, and unique identifier.

The search functionality matches user input against resource titles, descriptions, categories, and keywords.

## Features

- Search and filter resources using an interactive search field.
- Match search terms against titles, descriptions, categories, and keywords.
- Debounce search input before displaying loading feedback.
- Simulate asynchronous searches with a loading spinner.
- Indicate when search results are being updated using the `aria-busy` attribute.
- Display search results across multiple pages using pagination.
- Reset pagination when search criteria change.
- Provide navigational context through breadcrumbs.
- Communicate loading states, result counts, and search completion through accessible status announcements.
- Display a helpful message when no matching resources are found.
- Allow users to clear their search and return to all available resources.
- Support keyboard navigation throughout the search experience.
- Manage focus when users navigate between result pages after loading completes.

## Accessibility Considerations

### Search Input

- Uses an accessible Search Combobox with an associated label.
- Provides descriptive instructions to explain which resource fields are searched.
- Supports keyboard interaction with search suggestions.

### Loading Feedback

- Uses a loading spinner to provide visual feedback during simulated asynchronous searches.
- Applies `aria-busy` to the results section while results are being updated.
- Uses the Status component to announce loading progress and completed search results to screen readers.

### Search Results

- Uses semantic HTML elements, including an unordered list and individual list items.
- Uses article elements to group each resource's title, description, and category.
- Provides a clear heading for the results section.
- Displays an informative empty state when no matching resources are found.

### Pagination and Focus Management

- Provides pagination controls for navigating between result pages.
- Resets to the first page when search criteria change.
- Moves focus to the results heading after pagination loading completes, helping keyboard and screen reader users understand that the displayed results have changed.

## Usage

Import the Search Results example into a page:

```tsx
import { SearchResultsExamples } from './SearchResultsExamples';

function SearchResultsPage() {
  return (
    <main>
      <h1>Search and Results Page</h1>
      <SearchResultsExamples />
    </main>
  );
}

export default SearchResultsPage;
```

## Notes

This example uses local resource data and simulated asynchronous loading to demonstrate the search experience. In a production application, the filtering and loading logic can be connected to a search API or backend service.
