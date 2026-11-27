import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AppCard } from '../AppCard/AppCard';
import styles from './AppCatalog.module.css';

export function AppCatalog({ apps, categories, selectedCategory, onSelectCategory }) {
  const [query, setQuery] = useState('');
  const { t } = useLanguage();

  const localizedApps = useMemo(() => {
    return apps.map((app) => {
      const tr = t.catalog.apps[app.id];
      return tr ? { ...app, ...tr } : app;
    });
  }, [apps, t]);

  const categoryMap = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      map[cat.id] = t.categoriesSection.items[cat.id]?.name || cat.name;
    });
    return map;
  }, [categories, t]);

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return localizedApps.filter((app) => {
      const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const inName = app.name.toLowerCase().includes(normalized);
      const inDesc = app.shortDescription.toLowerCase().includes(normalized);
      const inTags = (app.tags || []).some((tag) => tag.toLowerCase().includes(normalized));
      return inName || inDesc || inTags;
    });
  }, [localizedApps, selectedCategory, query]);

  return (
    <section id="aplicaciones" className="section" aria-labelledby="catalogo-heading">
      <div className="container">
        <div className={styles.topBar}>
          <div>
            <span className="eyebrow">{t.catalog.eyebrow}</span>
            <h2 id="catalogo-heading" className="sectionTitle">
              {t.catalog.title}
            </h2>
            <p className="sectionSubtitle">{t.catalog.subtitle}</p>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.filters} role="group" aria-label={t.catalog.filterAria}>
            <button
              type="button"
              className={`${styles.filterBtn} ${selectedCategory === 'all' ? styles.filterBtnActive : ''}`}
              onClick={() => onSelectCategory('all')}
              aria-pressed={selectedCategory === 'all'}
            >
              {t.catalog.all} ({apps.length})
            </button>
            {categories.map((cat) => {
              const count = apps.filter((app) => app.category === cat.id).length;
              const isActive = selectedCategory === cat.id;
              const label = categoryMap[cat.id] || cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                  onClick={() => onSelectCategory(cat.id)}
                  aria-pressed={isActive}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          <div className={styles.searchWrap}>
            <Search size={15} className={styles.searchIcon} aria-hidden="true" />
            <label htmlFor="catalog-search" className="srOnly">
              {t.catalog.searchLabel}
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className={styles.searchInput}
            />
          </div>
        </div>

        {filteredApps.length > 0 ? (
          <div className={styles.grid}>
            {filteredApps.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                categoryName={categoryMap[app.category] || t.catalog.defaultCategory}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>{t.catalog.emptyText}</p>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setQuery('');
                onSelectCategory('all');
              }}
            >
              {t.catalog.resetBtn}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
