# JoApps — Portal Oficial

Portal central del ecosistema de aplicaciones y herramientas digitales gratuitas **JoApps**.

Construido con **React + Vite + CSS Modules**, pensado para mantenerse de forma sencilla y escalar progresivamente hasta incorporar 50 o más aplicaciones independientes.

---

## Cómo ejecutar el proyecto en tu computadora

1. Abrí una terminal en la carpeta `JoApps`.
2. Si es la primera vez, instalá las dependencias:
   ```bash
   npm install
   ```
3. Iniciá el servidor local de desarrollo:
   ```bash
   npm run dev
   ```
4. Para generar la compilación de producción (la carpeta `dist/` que usa Netlify):
   ```bash
   npm run build
   ```

---

## Cómo administrar y ampliar el portal sin romper el diseño

Todos los contenidos editables están separados en la carpeta `src/data/`:

| Archivo | Para qué sirve |
| :--- | :--- |
| `src/data/apps.js` | **Catálogo centralizado de aplicaciones.** Sumá nuevas apps o cambiá su estado (`disponible`, `en_desarrollo`, `proximamente`) y su URL. |
| `src/data/categories.js` | **Categorías del catálogo.** Sumá nuevas categorías (ej. `utilidades`, `imagenes`) agregando un bloque nuevo. |
| `src/data/siteConfig.js` | **Datos generales:** Instagram, TikTok, email de contacto, WhatsApp comercial, enlace de aportes voluntarios, publicidad y analítica. |
| `src/data/news.js` | **Novedades y lanzamientos** que aparecen en la sección de actualizaciones. |
| `src/data/faq.js` | **Preguntas frecuentes** de la sección de ayuda. |

### Ejemplo: cómo agregar una nueva aplicación en `src/data/apps.js`

Copiá y pegá este bloque dentro del array `apps`:

```js
{
  id: 'mi-nueva-app',
  name: 'Nombre de la App',
  shortDescription: 'Descripción breve de para qué sirve.',
  category: 'productividad', // debe coincidir con un id de src/data/categories.js
  icon: 'Wrench',            // ícono disponible en src/components/Icon.jsx
  url: 'https://mi-nueva-app.netlify.app',
  plannedSubdomain: 'https://nueva.joapps.com.ar',
  status: APP_STATUS.AVAILABLE, // o IN_DEVELOPMENT / COMING_SOON
  launchDate: null,
  featured: false,
  tags: ['Gratis', 'Sin registro'],
  featuresLabel: 'Funciones incluidas',
  features: [
    'Función principal 1',
    'Función principal 2',
  ],
}
```

---

## Preparación para etapas futuras

* **Panel administrativo:** Como los datos están aislados en `src/data/`, en una segunda etapa podrán leerse desde un backend o CMS con autenticación segura (sin exponer contraseñas en el navegador).
* **Publicidad discreta:** El componente `AdSlot` está integrado y desactivado (`siteConfig.ads.enabled = false`) para evitar anuncios ficticios hasta contar con una red aprobada.
* **Analítica con privacidad:** `src/utils/analytics.js` ya registra el punto de evento al abrir cada aplicación cuando actives tu proveedor de analítica.
* **Despliegue y dominios:** Consultá [GUIA_NETLIFY.md](./GUIA_NETLIFY.md) para publicar paso a paso en Netlify y configurar `joapps.com.ar` y sus subdominios.
