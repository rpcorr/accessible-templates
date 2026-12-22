import type { ReactNode } from 'react';
import { Breadcrumbs } from '../Navigations/Breadcrumbs';
import { BreadcrumbItem } from '../Navigations/Breadcrumbs/BreadcrumbItem';

type PageLayoutProps = {
  title: string;
  children: ReactNode;
  showCurrentBreadcrumb?: boolean;
  parentLabel?: string;
  parentHref?: string;
};

export function PageLayout({
  title,
  children,
  showCurrentBreadcrumb = true,
  parentLabel = 'Components',
  parentHref = '/components',
}: PageLayoutProps) {
  return (
    <section className="stack">
      <Breadcrumbs separator="slash">
        <>
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          {showCurrentBreadcrumb ? (
            <>
              <BreadcrumbItem href={parentHref}>{parentLabel}</BreadcrumbItem>
              <BreadcrumbItem current>{title}</BreadcrumbItem>
            </>
          ) : (
            <BreadcrumbItem current>{parentLabel}</BreadcrumbItem>
          )}
        </>
      </Breadcrumbs>

      <h2>{title}</h2>
      {children}
    </section>
  );
}
