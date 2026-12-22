import { PageLayout } from '../../components/PageLayout/PageLayout';
import { SearchBox } from '../../components/FormControls/SearchBox/SearchBox';
import { CategoryFilter } from '../../components/CategoryFilter/CategoryFilter';
import { useTemplateFilters } from '../../hooks/useTemplateFilters';
import { templateCategories } from '../../data/templateData';
import { TemplateResults } from './TemplateResults';
import styles from './TemplatesPage.module.css';

export function TemplatesPage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategories,
    filteredGroups,
    resultCount,
    updateCategories,
    toggleCategory,
    clearFilters,
  } = useTemplateFilters();

  return (
    <PageLayout
      title="Templates"
      showCurrentBreadcrumb={false}
      parentLabel="Templates"
    >
      <main className="stack">
        <p className={styles.intro}>
          Explore accessible page templates built with reusable UI components
          and designed to meet WCAG 2.2 AA requirements.
        </p>

        <section aria-label="Search and filter templates" className="stack">
          <SearchBox
            label="Search templates"
            placeholder="Search by template name, description or component"
            value={searchQuery}
            onChange={setSearchQuery}
          />

          <CategoryFilter
            categories={templateCategories}
            selectedCategories={selectedCategories}
            onToggleCategory={toggleCategory}
            onUpdateCategories={updateCategories}
          />

          <div className={styles.filterSummary}>
            <p aria-live="polite" aria-atomic="true">
              {resultCount === 1
                ? 'Showing 1 template'
                : `Showing ${resultCount} templates`}
            </p>

            {(searchQuery || selectedCategories.length > 0) && (
              <button type="button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </section>

        <TemplateResults groups={filteredGroups} />
      </main>
    </PageLayout>
  );
}
