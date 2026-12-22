import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';

import {
  templateGroups,
  templateCategories,
  type TemplateCategory,
} from '../data/templateData';

export function useTemplateFilters() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategories = useMemo(
    () =>
      searchParams
        .getAll('category')
        .filter((category): category is TemplateCategory =>
          templateCategories.includes(category as TemplateCategory),
        ),
    [searchParams],
  );

  const filteredGroups = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return templateGroups
      .filter(
        (group) =>
          selectedCategories.length === 0 ||
          selectedCategories.includes(group.category),
      )
      .map((group) => ({
        ...group,
        templates: group.templates.filter((template) => {
          const searchableText =
            `${template.name} ${template.description} ${template.components.join(' ')}`.toLowerCase();

          return searchableText.includes(normalizedQuery);
        }),
      }))
      .filter((group) => group.templates.length > 0);
  }, [searchQuery, selectedCategories]);

  const resultCount = filteredGroups.reduce(
    (total, group) => total + group.templates.length,
    0,
  );

  function updateCategories(nextCategories: TemplateCategory[]) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      nextParams.delete('category');

      nextCategories.forEach((category) => {
        nextParams.append('category', category);
      });

      return nextParams;
    });
  }

  function toggleCategory(category: TemplateCategory) {
    updateCategories(
      selectedCategories.includes(category)
        ? selectedCategories.filter((item) => item !== category)
        : [...selectedCategories, category],
    );
  }

  function clearFilters() {
    setSearchQuery('');
    updateCategories([]);
  }

  return {
    searchQuery,
    setSearchQuery,
    selectedCategories,
    filteredGroups,
    resultCount,
    updateCategories,
    toggleCategory,
    clearFilters,
  };
}
