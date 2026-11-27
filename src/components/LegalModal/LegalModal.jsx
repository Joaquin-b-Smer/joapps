import { useEffect } from 'react';
import { X } from 'lucide-react';
import styles from './LegalModal.module.css';

export function LegalModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(event) => event.stopPropagation()}>
        <div className={styles.header}>
          <h2 id="legal-modal-title" className={styles.title}>
            {isPrivacy ? 'Política de Privacidad' : 'Términos de Uso'}
          </h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Cerrar ventana"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {isPrivacy ? (
          <div className={styles.body}>
            <p>
              En JoApps valoramos la privacidad de las personas que utilizan el portal y nuestras
              herramientas digitales gratuitas.
            </p>
            <h3>1. Datos recopilados en el portal</h3>
            <p>
              Podés navegar el portal sin registrarte ni brindar datos personales. Si enviás una
              sugerencia o una solicitud de presupuesto mediante los formularios, solo utilizamos la
              información que decidís compartir para evaluar tu idea o responder tu consulta.
            </p>
            <h3>2. Independencia entre aplicaciones</h3>
            <p>
              Cada aplicación de JoApps funciona en su propio entorno independiente. Los archivos o
              datos que proceses en una aplicación no se comparten entre distintas herramientas ni
              se utilizan con fines publicitarios.
            </p>
            <h3>3. No venta de información y publicidad responsable</h3>
            <p>
              No vendemos datos personales. Si en el futuro se incorporan espacios publicitarios o
              analítica agregada, se informará con claridad y se respetarán los mecanismos de
              consentimiento y la normativa vigente.
            </p>
          </div>
        ) : (
          <div className={styles.body}>
            <p>
              El acceso y uso del portal JoApps implica la aceptación de estas condiciones básicas
              pensadas para mantener un ecosistema útil y transparente.
            </p>
            <h3>1. Uso gratuito de herramientas públicas</h3>
            <p>
              Las aplicaciones públicas listadas en JoApps se ofrecen de manera gratuita. En caso de
              que alguna herramienta requiera límites técnicos por motivos de seguridad, capacidad o
              costos de infraestructura, dichos límites se indicarán de forma explícita.
            </p>
            <h3>2. Enlaces a aplicaciones independientes</h3>
            <p>
              JoApps actúa como portal central de descubrimiento y redirige a cada aplicación
              independiente. Las herramientas marcadas como “En desarrollo” o “Próximamente” son
              informativas y estarán disponibles únicamente cuando completen su etapa de pruebas.
            </p>
            <h3>3. Uso responsable</h3>
            <p>
              Los usuarios son responsables del contenido y los archivos que procesan en cada
              herramienta, debiendo respetar los derechos de autor y la legislación aplicable.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
