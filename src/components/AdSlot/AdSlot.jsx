import { siteConfig } from '../../data/siteConfig';
import styles from './AdSlot.module.css';

/**
 * Espacio reservado para publicidad discreta y claramente identificada.
 * Permanece completamente oculto mientras `siteConfig.ads.enabled` sea `false`
 * (sin anuncios ficticios ni cajas vacías).
 */
export function AdSlot({ slotId }) {
  if (!siteConfig.ads.enabled) {
    return null;
  }

  return (
    <aside
      className={`container ${styles.wrapper}`}
      aria-label="Espacio publicitario"
      data-ad-slot={slotId}
    >
      <div className={styles.slot}>
        <span className={styles.label}>Publicidad</span>
      </div>
    </aside>
  );
}
