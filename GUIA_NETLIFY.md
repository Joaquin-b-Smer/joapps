# Guía de Publicación en Netlify, Formularios y Dominios — JoApps

Esta guía explica paso a paso cómo publicar el portal **JoApps** en Netlify y cómo conectar más adelante el dominio `joapps.com.ar` y los subdominios independientes de cada aplicación.

> **Importante:** No se modificó ningún DNS, registro en NIC.ar ni configuración externa de forma automática. Ejecutá estos pasos únicamente cuando decidas publicar.

---

## 1. Publicar el portal JoApps en Netlify

### Opción recomendada (conectando un repositorio Git en GitHub)
1. Creá un repositorio privado o público en GitHub (por ejemplo `joapps-portal`) y subí esta carpeta.
2. Ingresá a [app.netlify.com](https://app.netlify.com) y hacé clic en **Add new site → Import an existing project**.
3. Elegí tu repositorio `joapps-portal`.
4. Netlify detectará automáticamente el archivo `netlify.toml` con esta configuración:
   * **Build command:** `npm run build`
   * **Publish directory:** `dist`
5. Hacé clic en **Deploy site**.

### Opción alternativa rápida (arrastrar carpeta compilada)
1. Ejecutá `npm run build` en tu computadora.
2. Arrastrá la carpeta `dist/` en **Netlify Drop** o desde **Deploys** en tu panel de Netlify.
*(Nota: para que Netlify Forms funcione de forma más estable con actualizaciones frecuentes, es preferible conectar GitHub).*

---

## 2. Cómo activar y revisar los formularios (Netlify Forms)

El portal incluye dos formularios preparados con validación y campo oculto antispam (`bot-field`):
* **`sugerir-aplicacion`** (Sección *Sugerí una aplicación*)
* **`consulta-proyecto`** (Sección *Desarrollo a medida — Contanos sobre tu proyecto*)

Pasos luego del primer deploy en Netlify:
1. Entrá a tu sitio en Netlify → **Forms**.
2. Si aparece la opción **Enable form detection**, activala y hacé un nuevo deploy.
3. Verificá que aparezcan listados ambos formularios (`sugerir-aplicacion` y `consulta-proyecto`).
4. Para recibir automáticamente un correo con todos los datos del cliente cada vez que envíen una consulta:
   * Entrá a **Project configuration (o Site configuration) → Notifications → Emails and webhooks → Add notification → Email notification**.
   * En **Event to listen for**, elegí **New form submission**.
   * En **Email to notify**, ingresá `JoApps.info@gmail.com`.
   * En **Form**, elegí **`consulta-proyecto`** (o *Any form* si también querés recibir las sugerencias).
   * Guardá los cambios con **Save**.

---

## 3. Configurar el dominio `joapps.com.ar` y subdominios (cuando esté registrado)

Cada aplicación debe seguir siendo un **sitio independiente en Netlify** (un proyecto para JoApps, otro para PDFNauta, otro para Agenda, etc.).

### A. Conectar el dominio principal (`joapps.com.ar`) al portal JoApps
1. En Netlify, abrí el proyecto del **portal JoApps** → **Domain management → Add a domain**.
2. Escribí `joapps.com.ar` y confirmá.
3. Si delegás DNS a Netlify (recomendado para gestionar subdominios fácilmente):
   * Netlify te mostrará 4 servidores DNS (`dns1.p0x.nsone.net`, etc.).
   * En **NIC.ar**, delegá `joapps.com.ar` a esos servidores DNS.
4. Si preferís mantener tus propios DNS externos:
   * Creá un registro **A** apuntando `@` a la IP del balanceador que indique Netlify (habitualmente `75.2.60.5`, verificar en el panel de Netlify al momento de configurar) y un registro **CNAME** para `www` apuntando a `<tu-sitio-joapps>.netlify.app`.

### B. Conectar cada subdominio a su proyecto independiente
Repetir este proceso por cada aplicación cuando esté lista:

| Aplicación | Subdominio previsto | Proyecto de Netlify donde se agrega |
| :--- | :--- | :--- |
| PDFNauta | `pdfnauta.joapps.com.ar` | Proyecto independiente de PDFNauta |
| Agenda inteligente | `agenda.joapps.com.ar` | Proyecto independiente de Agenda |
| Separador de pistas | `musica.joapps.com.ar` | Proyecto independiente de Música |
| Creador automático de Reels | `reels.joapps.com.ar` | Proyecto independiente de Reels |

Pasos para cada subdominio (ejemplo con PDFNauta):
1. Abrí el proyecto de **PDFNauta** en Netlify → **Domain management → Add a domain**.
2. Agregá `pdfnauta.joapps.com.ar`.
3. Si los DNS están en Netlify, el registro se crea automáticamente. Si usás DNS externos, agregá un registro **CNAME** con host `pdfnauta` apuntando a `pdfnauta.netlify.app`.
4. En **Domain management → HTTPS**, hacé clic en **Verify DNS configuration** y **Provision certificate** para activar SSL/HTTPS gratuito (Let's Encrypt).
5. Comprobá que `https://pdfnauta.joapps.com.ar` abra con candado HTTPS y recién entonces actualizá `url` en `src/data/apps.js` dentro del portal JoApps.

---

## 4. Conectar Google Search Console (SEO)

1. Cuando `https://joapps.com.ar` esté activo, entrá a [Google Search Console](https://search.google.com/search-console).
2. Agregá la propiedad `https://joapps.com.ar` y elegí verificación por etiqueta HTML (o registro TXT de DNS).
3. Si elegís etiqueta HTML, pegá tu código en `index.html` descomentando la línea `google-site-verification` y volvé a publicar.
4. En el menú **Sitemaps**, enviá `https://joapps.com.ar/sitemap.xml`.

---

## 5. Cuidado de los límites del plan gratuito de Netlify

* Netlify Free opera con un fondo común de **300 créditos mensuales** (límite duro: si se agotan, el sitio se pausa sin cobros sorpresa).
* **Recomendación práctica:** Probá tus cambios localmente con `npm run dev` y agrupá varias modificaciones antes de publicar en producción, ya que cada deploy productivo exitoso consume 15 créditos.
* Para futuras apps que procesen audio pesado, video o IA, evaluá el procesamiento en el navegador o servicios externos dedicados para no agotar los créditos del portal.
