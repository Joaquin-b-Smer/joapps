import { ArrowRight } from 'lucide-react';
import { Icon } from '../Icon';
import { APP_STATUS } from '../../data/apps';
import styles from './CategorySection.module.css';

export function CategorySection({ categories, apps, selectedCategory, onSelectCategory }) {
  function handleCategoryClick(categoryId) {
    onSelectCategory(categoryId);
    const catalogEl = document.getElementById('aplicaciones');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section id="categorias" className="section sectionAlt" aria-labelledby="categorias-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Organización clara</span>
          <h2 id="categorias-heading" className="sectionTitle">
            Explorá por categorías
          </h2>
          <p className="sectionSubtitle">
            Elegí un área para filtrar el catálogo. La estructura está preparada para incorporar
            nuevas categorías a medida que crece el ecosistema.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((category) => {
            const categoryApps = apps.filter((app) => app.category === category.id);
            const availableCount = categoryApps.filter(
              (app) => app.status === APP_STATUS.AVAILABLE
            ).length;
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
                onClick={() => handleCategoryClick(category.id)}
                aria-pressed={isActive}
              >
                <div>
                  <div className={styles.topRow}>
                    <div className={styles.iconBox}>
                      <Icon name={category.icon} size={21} />
                    </div>
                    <span className={styles.countBadge}>
                      {categoryApps.length}{' '}
                      {categoryApps.length === 1 ? 'herramienta' : 'herramientas'}
                    </span>
                  </div>

                  <h3 className={styles.name} style={{ marginTop: '14px' }}>
                    {category.name}
                  </h3>
                  <p className={styles.description}>{category.description}</p>
                </div>

                <span className={styles.footerRow}>
                  {availableCount > 0
                    ? `${availableCount} disponible ahora · Ver categoría`
                    : 'Ver proyectos de esta categoría'}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
