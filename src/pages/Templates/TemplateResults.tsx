import type { TemplateGroup } from '../../data/templateData';
import { TemplateCard } from './TemplateCard';
import styles from './TemplatesPage.module.css';

interface TemplateResultsProps {
  groups: TemplateGroup[];
}

export function TemplateResults({ groups }: TemplateResultsProps) {
  if (groups.length === 0) {
    return (
      <p className={styles.emptyState} role="status">
        No templates found. Try adjusting your search or filters.
      </p>
    );
  }

  return (
    <div className={styles.templateResults}>
      {groups.map((group) => (
        <section key={group.category} className={styles.templateGroup}>
          <div className={styles.templateGroupHeader}>
            <h2>{group.category}</h2>
            <p>{group.description}</p>
          </div>

          <div className={styles.templateGrid}>
            {group.templates.map((template) => (
              <TemplateCard
                key={template.path}
                template={template}
                category={group.category}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
