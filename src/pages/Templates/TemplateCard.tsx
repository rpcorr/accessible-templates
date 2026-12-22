import { Link } from 'react-router';
import type { TemplateItem, TemplateCategory } from '../../data/templateData';
import styles from './TemplatesPage.module.css';

interface TemplateCardProps {
  template: TemplateItem;
  category: TemplateCategory;
}

export function TemplateCard({ template, category }: TemplateCardProps) {
  return (
    <article className={styles.templateCard}>
      <div className={styles.templateCardContent}>
        <p className={styles.templateCategory}>{category}</p>

        <h3>{template.name}</h3>

        <p>{template.description}</p>

        <div>
          <h4>Included components</h4>
          <ul className={styles.componentList}>
            {template.components.map((component) => (
              <li key={component}>{component}</li>
            ))}
          </ul>
        </div>

        <Link to={template.path} className={styles.templateLink}>
          View template
        </Link>
      </div>
    </article>
  );
}
