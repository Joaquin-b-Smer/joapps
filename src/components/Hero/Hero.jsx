import { ArrowDown, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import styles from './Hero.module.css';

const PILLARS = [
  {
    icon: CheckCircle2,
    title: 'Uso 100% gratuito',
    description: 'Sin suscripciones, planes ocultos ni límites artificiales para obligarte a pagar.',
  },
  {
    icon: Layers,
    title: 'Aplicaciones independientes',
    description: 'Cada herramienta corre de forma autónoma para ofrecer estabilidad y rapidez.',
  },
  {
    icon: ShieldCheck,
    title: 'Sin registro obligatorio',
    description: 'Entrás, resolvés tu tarea cotidiana y seguís, cuidando siempre tu privacidad.',
  },
];

export function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.glowLayer}>
        <div className="container">
          <div className={styles.content}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              Ecosistema de herramientas gratuitas · Sin suscripciones
            </div>

            <h1 className={styles.title}>
              Herramientas digitales para{' '}
              <span className={styles.highlight}>simplificar tu día</span>.
            </h1>

            <p className={styles.subtitle}>
              Aplicaciones gratuitas, simples y útiles para trabajar, crear y resolver tareas
              cotidianas. Sin suscripciones ni complicaciones.
            </p>

            <div className={styles.ctaGroup}>
              <a href="#aplicaciones" className={styles.btnPrimary}>
                Explorar aplicaciones
                <ArrowDown size={17} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a href="#acerca" className={styles.btnSecondary}>
                Conocer JoApps
              </a>
            </div>
          </div>

          <div className={styles.pillars}>
            {PILLARS.map((pillar) => {
              const PillarIcon = pillar.icon;
              return (
                <div key={pillar.title} className={styles.pillarCard}>
                  <div className={styles.pillarIcon}>
                    <PillarIcon size={18} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                    <p className={styles.pillarDesc}>{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
