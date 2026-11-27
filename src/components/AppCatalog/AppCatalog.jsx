import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AppCard } from '../AppCard/AppCard';
import styles from './AppCatalog.module.css';

export function AppCatalog({ apps, categories, selectedCategory, onSelectCategory }) {
  const [query, setQuery] = useState('');

  const categoryMap = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      map[cat.id] = cat.name;
    });
    return map;
  }, [categories]);

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const inName = app.name.toLowerCase().includes(normalized);
      const inDesc = app.shortDescription.toLowerCase().includes(normalized);
      const inTags = (app.tags || []).some((tag) => tag.toLowerCase().includes(normalized));
      return inName || inDesc || inTags;
    });
  }, [apps, selectedCategory, query]);

  return (
    <section id="aplicaciones" className="section" aria-labelledby="catalogo-heading">
      <div className="container">
        <div className={styles.topBar}>
          <div>
            <span className="eyebrow">Catálogo oficial</span>
            <h2 id="catalogo-heading" className="sectionTitle">
              Aplicaciones gratuitas
            </h2>
            <p className="sectionSubtitle">
              Accedé gratis a las herramientas ya disponibles y conocé las que estamos desarrollando
              para el ecosistema JoApps.
            </p>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.filters} role="group" aria-label="Filtrar aplicaciones por categoría">
            <button
              type="button"
              className={`${styles.filterBtn} ${selectedCategory === 'all' ? styles.filterBtnActive : ''}`}
              onClick={() => onSelectCategory('all')}
              aria-pressed={selectedCategory === 'all'}
            >
              Todas ({apps.length})
            </button>
            {categories.map((cat) => {
              const count = apps.filter((app) => app.category === cat.id).length;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                  onClick={() => onSelectCategory(cat.id)}
                  aria-pressed={isActive}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className={styles.searchWrap}>
            <Search size={15} className={styles.searchIcon} aria-hidden="true" />
            <label htmlFor="catalog-search" className="srOnly">
              Buscar aplicación
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar herramienta..."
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
                categoryName={categoryMap[app.category] || 'General'}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No encontramos aplicaciones que coincidan con tu búsqueda.</p>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setQuery('');
                onSelectCategory('all');
              }}
            >
              Ver todas las aplicaciones
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
