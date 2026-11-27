import { Eye, Lock, Sparkles } from 'lucide-react';
import styles from './About.module.css';

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: 'Gratuitas y accesibles',
    description:
      'Queremos diferenciarnos de las plataformas que dejan usar unas pocas funciones y luego exigen pagar. Nuestras herramientas públicas son gratuitas.',
  },
  {
    icon: Eye,
    title: 'Transparencia real',
    description:
      'Si una aplicación requiere límites técnicos por seguridad, infraestructura o costos, los explicamos con claridad y nunca como bloqueos comerciales encubiertos.',
  },
  {
    icon: Lock,
    title: 'Respeto por tu privacidad',
    description:
      'No vendemos datos personales ni utilizamos archivos privados con fines publicitarios. Además, cada aplicación es independiente en código y datos.',
  },
];

export function About() {
  return (
    <section id="acerca" className="section sectionAlt" aria-labelledby="acerca-heading">
      <div className="container">
        <div className={styles.layout}>
          <div>
            <span className="eyebrow">Filosofía JoApps</span>
            <h2 id="acerca-heading" className="sectionTitle">
              Acerca de JoApps
            </h2>
            <p className={styles.lead}>
              JoApps es un ecosistema de herramientas digitales creado para hacer más simples las
              tareas cotidianas. Desarrollamos aplicaciones prácticas, accesibles y gratuitas,
              buscando que cualquier persona pueda aprovechar la tecnología sin barreras
              innecesarias.
            </p>
            <p className={styles.lead}>
              Cada herramienta funciona de forma independiente con su propia identidad y entorno,
              reunidas en este portal central para que siempre puedas encontrar lo que necesitás en
              un solo lugar.
            </p>
          </div>

          <div className={styles.principles}>
            {PRINCIPLES.map((item) => {
              const PrincipleIcon = item.icon;
              return (
                <article key={item.title} className={styles.principleCard}>
                  <div className={styles.iconBox}>
                    <PrincipleIcon size={18} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={styles.principleTitle}>{item.title}</h3>
                    <p className={styles.principleDesc}>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
