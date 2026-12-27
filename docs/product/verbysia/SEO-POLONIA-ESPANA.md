# SEO de Verbysia — Polonia y España

Fecha: 2026-12-07 · Dominio: https://www.verbysia.com

## 1. Mercados y lo que vendemos en cada uno

| Mercado                 | Público                                                            | Producto                                                                        | Idioma de las páginas | URLs                                              |
| ----------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------- |
| **Polonia** (principal) | Polacos que aprenden español (también polacos que viven en España) | Hiszpański dla Polaków — curso principal, de pago                               | Polaco                | slugs polacos en la raíz (`/kurs-a1`, `/cennik`…) |
| **España**              | Hispanohablantes que aprenden polaco                               | Polaco para hispanohablantes — A1–C2 completos, parte gratuita y planes de pago | Español               | bajo `/es/` (`/es/curso-de-polaco`)               |

Son **productos distintos**, no traducciones: las páginas de un mercado **no** son alternativas `hreflang` de las del
otro. Si algún día se traduce una página (p. ej. el método PUENTE en español), se declara en `alternates` de
`seo-pages.ts` y el servidor añade el `hreflang` y el sitemap lo recoge solo.

## 2. Auditoría (estado antes de este trabajo)

| Problema                                                                      | Impacto                                                                                       |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Todas las URLs servían el mismo `index.html` (mismo título, descripción y OG) | Previews de WhatsApp/Facebook/LinkedIn y crawlers sin JS veían la home en todas las páginas   |
| Sin `canonical`, sin `hreflang`, sin datos estructurados                      | Riesgo de duplicados (`/cennik` vs `/cennik/` vs `?utm=`), Google sin señales de idioma/curso |
| URLs inexistentes respondían **200** (soft 404)                               | Google puede indexar basura (`/wp-login.php`, enlaces rotos)                                  |
| El español sólo existía como preferencia en `localStorage` (misma URL)        | **Imposible indexar nada en español → cero visibilidad en España**                            |
| Sitemap estático a mano                                                       | Se desincroniza de las páginas reales                                                         |
| Ninguna página para el curso de polaco en español                             | No había qué posicionar en España                                                             |
| Sin `og:image`                                                                | Previews sin imagen en redes sociales                                                         |
| Semrush sin unidades API                                                      | No hay volúmenes de búsqueda en este documento (ver §5)                                       |

## 3. Lo implementado (2026-12-07)

**Servidor** (`apps/api/src/web/seo/`):

- `seo-pages.ts` — lista única de páginas indexables (título, descripción, idioma, breadcrumb, schema, sitemap).
- Cada página indexable se sirve con su propio `<head>`: `<html lang>`, `<title>`, description, `canonical`,
  `hreflang` (autorreferente + `x-default` en la home), Open Graph (`og:url`, `og:locale` pl_PL / es_ES), Twitter card
  y JSON-LD:
  - Home: `Organization` + `WebSite`.
  - `/kurs-a1`: `Course` (de pago, en polaco). `/es/curso-de-polaco`: `Course` (de pago con parte gratuita,
    `CourseInstance` online).
  - Resto: `BreadcrumbList` desde la home de su mercado.
- `/sitemap.xml` generado desde la misma lista (con `xhtml:link` cuando haya traducciones reales). Se borró el
  estático de `apps/web/public`.
- **404 reales**: una navegación a una ruta que la SPA no conoce recibe el shell con estado 404 y `noindex`.
  `/es/…` sólo contiene las páginas listadas.
- `noindex, follow` en páginas útiles pero no buscables: login, registro, reset, verificación, newsletter, compra.
- `/pagina/` → 301 → `/pagina` (conserva la query) para no partir el ranking entre dos URLs.

**Web**:

- Nueva landing **`/es/curso-de-polaco`** en español (`i18n/course-landings.ts` + `course-landing-page.tsx`):
  qué incluye, lo difícil del polaco explicado para hispanohablantes, niveles, para quién, FAQ visible y CTA.
- Cualquier URL bajo `/es/` pone la interfaz en español (y lo recuerda).
- Enlace interno desde «Nasze kursy» (`/inne-kursy`) a la landing española.
- Títulos polacos alineados con los del servidor (home, wyzwanie, cennik, faq).

> Mantener sincronizados: si cambia un `metaTitle` en `i18n/pl/marketing.ts`, cambiarlo también en `seo-pages.ts`
> (Google renderiza la SPA y lee también el título del cliente). Si se añade una ruta pública nueva, añadirla a
> `seo-pages.ts` y, si su primer segmento es nuevo, a `SPA_ROUTE_SEGMENTS` (si no, responderá 404).

## 3 bis. Segunda fase (2026-12-22)

- **Contenido en el HTML servido.** El build de la web renderiza cada página indexable (`apps/web/src/prerender.tsx`,
  `infrastructure/web/prerender.mjs` → `dist/prerendered.json`) y la API lo mete en el `#root`. Antes el HTML sólo
  llevaba el `<head>`; ahora los rastreadores sin JavaScript (Bing en parte, asistentes de IA, redes) leen el texto.
- **21 guías públicas** + 2 índices: `/poradnik/…` (10, español para polacos) y `/es/guia/…` (11, polaco para
  hispanohablantes). Contenido en `content/guides/<curso>.json` (esquema `guide-file.schema.ts`): introducción, tablas
  (reutiliza un tema de `grammar` con `topicId` y/o secciones propias), errores típicos, preguntas, guías relacionadas y
  CTA. Datos estructurados `Article` + migas de pan de tres niveles, `lastmod` en el sitemap, enlaces en el pie.
- **`noindex` en todo lo que no está en la lista** (`/learn/…`, `/es/aprender/…`, panel…): antes salían todas con el
  mismo título y sin texto propio.
- **Imágenes para redes** `apps/web/public/og/verbysia-{pl,es}.png`, dibujadas con HTML
  (`node infrastructure/web/og-images.mjs`), sin API de imágenes.
- `/es` → 301 a `/es/curso-de-polaco` (antes 404). `robots.txt` cubre también `/es/aprender/…`.
- Corregido el `Course` del polaco: decía «gratis, precio 0» y el curso ya es de pago.

**Añadir una guía:** una entrada más en `content/guides/*.json`; ruta, sitemap, `<head>` y HTML salen solos. Actualizar
`updated`. **Añadir una página fija:** `seo-pages.ts` + `apps/web/prerender-paths.json` (un test comprueba que coinciden).

## 3 ter. Chequeo SEO y GEO (2026-12-24)

GEO = que los asistentes de IA (ChatGPT, Perplexity, Gemini, Copilot…) encuentren, entiendan y citen la web.

- **Datos desfasados corregidos** en `/es/curso-de-polaco`, el selector de cursos y los precios: decían «todo gratis» y «A2/B1 en
  preparación»; el curso de polaco tiene A1–C2 publicados. Es lo que una IA habría repetido.
- **`FAQPage` en el HTML servido** de las guías, las dos páginas de preguntas y la landing de polaco (antes lo añadía sólo el
  JavaScript). Google ya casi no muestra ese resultado enriquecido; sirve para que otros lectores separen pregunta y respuesta.
- **`/llms.txt`**, generado de la misma lista que el sitemap. Es un estándar propuesto: coste nulo, efecto no demostrado.
- **Portadas → guías**: `/hiszpanski` y `/es/curso-de-polaco` enlazan seis guías y el índice; antes sólo el pie.
- **Fecha de actualización visible** en cada guía, y encabezados sin saltos en los índices.
- **`robots.txt`** ya no bloquea las páginas con `noindex`: un rastreador bloqueado no puede leer esa etiqueta. Sólo quedan
  cerradas las direcciones con token de correo.
- Comprobado y correcto: acceso de GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot y bingbot; compresión y caché; un `h1` por
  página; sin saltos de diseño al cargar (CLS ≈ 0).
- **Menos JavaScript en la primera visita**: de unos 250 a unos 200 KB comprimidos (JS + CSS). Cada página se descarga al abrirla
  (`router.tsx`, con un test que lo exige) y los textos legales sólo viajan con sus dos páginas. Lo que queda es React, el
  enrutador, Zod y los textos de interfaz de los dos idiomas.

## 3 quater. Blog, guías y contenido nuevos (2026-12-25)

- **Blog** en cada mercado: `/blog` (5 artículos en polaco) y `/es/blog` (5 en español). Contenido en
  `content/blog/<curso>.json`, con el mismo mecanismo que las guías: HTML prerenderizado, sitemap,
  `llms.txt`, `BlogPosting` con fechas e imagen, `FAQPage`, migas de pan e imagen propia al compartir.
- Cada artículo **responde en el primer párrafo**, lleva tablas y preguntas cortas (lo que citan los
  buscadores con IA), enlaza a guías y páginas del curso y nombra sus fuentes cuando da datos.
- **6 guías más**: por/para, czasy przeszłe, subjuntivo · verbos de movimiento, pasado, comparativo.
- La página del curso de polaco pasa a contar lo mismo que la del español: prueba, reto, método,
  temario y precios.
- **Añadir un artículo**: un bloque nuevo en el JSON y su imagen en `apps/web/public/img` (`.webp` de
  960×548 y `.jpg` de 1200×630). Las pruebas comprueban enlaces, imágenes y longitudes.

## 4. Acciones que tienes que hacer tú (no puedo: necesitan tus cuentas)

1. **Google Search Console** (ya está el fichero de verificación `googlea53f7c6145a78fde.html`):
   - Enviar `https://www.verbysia.com/sitemap.xml`.
   - Inspeccionar e «solicitar indexación» de `/`, `/kurs-a1`, `/wyzwanie-7-dni`, `/es/curso-de-polaco`,
     `/poradnik` y `/es/guia`. Volver a enviar el sitemap tras desplegar las guías.
   - Revisar en 2–4 semanas el informe de páginas (los 404 nuevos son esperados y buenos).
2. **Bing Webmaster Tools**: importar la propiedad desde Search Console (Bing alimenta también a varios asistentes de IA).
3. **Imagen para redes (`og:image`)** — hecha (§3 bis). Si prefieres un diseño propio, sustituye los dos PNG (1200×630).
4. **Google Business Profile**: no aplica (no hay local físico); no crearlo.

## 5. Palabras clave objetivo (a validar con datos)

Sin unidades de Semrush no hay volúmenes. Validar con Google Keyword Planner (gratis con cuenta de Ads) o, cuando
haya tráfico, con Search Console. Prioridad = intención comercial × encaje con lo que ya existe.

### Polonia (google.pl, polaco)

| Cluster                     | Keywords semilla                                                                 | Página                        |
| --------------------------- | -------------------------------------------------------------------------------- | ----------------------------- |
| Curso online                | kurs hiszpańskiego online, nauka hiszpańskiego online, hiszpański online         | `/`                           |
| Desde cero                  | hiszpański od podstaw, hiszpański dla początkujących, hiszpański od zera         | `/wyzwanie-7-dni`, `/kurs-a1` |
| Gratis                      | darmowy kurs hiszpańskiego, hiszpański za darmo                                  | `/wyzwanie-7-dni`             |
| Nivel                       | hiszpański A1, kurs hiszpańskiego A1                                             | `/kurs-a1`                    |
| Test                        | test z hiszpańskiego, test poziomu hiszpański, test słuchu hiszpański            | `/test-sluchu`                |
| Libro                       | podręcznik do hiszpańskiego, książka do nauki hiszpańskiego                      | `/ksiazka`                    |
| Polacos en España           | hiszpański dla Polaków w Hiszpanii, praca w Hiszpanii język                      | **por crear** (§6)            |
| Informacionales (gramática) | ser czy estar, czasy w hiszpańskim, odmiana czasowników hiszpańskich, subjuntivo | `/poradnik/…` (parcial)       |

### España (google.es, español)

| Cluster         | Keywords semilla                                                       | Página                                                            |
| --------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Curso           | curso de polaco online, curso de polaco gratis, aprender polaco online | `/es/curso-de-polaco`                                             |
| Desde cero      | aprender polaco desde cero, polaco para principiantes                  | `/es/curso-de-polaco`                                             |
| Dificultad      | es difícil el polaco, casos en polaco, declinaciones polaco            | `/es/guia/es-dificil-el-polaco`, `/es/guia/casos-del-polaco`      |
| Pronunciación   | pronunciación polaca, cómo se pronuncia sz cz rz                       | `/es/guia/pronunciacion-polaca`                                   |
| Frases          | frases básicas en polaco, saludos en polaco, números en polaco         | `/es/guia/frases-basicas-en-polaco`, `/es/guia/numeros-en-polaco` |
| Erasmus / vivir | Erasmus Polonia idioma, vivir en Polonia idioma                        | **por crear**                                                     |

## 6. Plan de contenidos (siguiente fase)

El mayor potencial de tráfico está en búsquedas informativas (gramática, frases). Tenemos material de sobra en
`content/languages/*/grammar` y en las lecciones; hay que **publicarlo como páginas indexables** sin regalar el curso:

1. **Guías públicas**: 21 publicadas (§3 bis). Siguientes candidatas:
   - PL: czasy przeszłe (indefinido / perfecto / imperfecto), subjuntivo, por czy para, tryb rozkazujący, dni tygodnia i
     miesiące, hiszpański w pracy.
   - ES: acusativo, locativo e instrumental, verbos de movimiento, días y meses, declinación del adjetivo, polaco para
     el trabajo.
2. **Landing «Hiszpański dla Polaków w Hiszpanii»** (Polacos residentes en España: trabajo, papeleo, médico).
3. **Landing «Polaco para Erasmus»** en España.
4. Ritmo: 2 guías/semana alternando mercados; cada guía enlaza a la lección correspondiente y a la landing.
5. Contenido siempre cuidado y verificado (regla del proyecto: crear contenido, nunca rellenar).

## 7. Enlaces y autoridad (off-page)

- **Polonia**: grupos y foros de polacos en España («Polacy w Hiszpanii»), blogs de viajes a España, profesores de
  español que recomienden el test de comprensión auditiva gratuito, listados de recursos en universidades.
- **España**: oficinas Erasmus y blogs de estudiantes en Polonia, Instituto Polaco de Cultura, asociaciones
  hispano-polacas, comunidades de parejas mixtas. El curso **gratuito** es el argumento para conseguir enlaces.
- Recursos «enlazables»: el test de comprensión auditiva, la muestra gratuita del libro y las guías de §6.
- Nada de compra de enlaces ni intercambios masivos.

## 8. Medición

- Search Console separando por país (Polonia / España) y por carpeta (`/` vs `/es/`): impresiones, CTR, posición.
- Objetivos a 3 meses (orientativos): todas las URLs del sitemap indexadas; `/es/curso-de-polaco` en top 20 para
  «curso de polaco online»; CTR > 3 % en las páginas polacas con impresiones.
- Conversiones a medir: registros con origen orgánico (cuando haya analítica con consentimiento).

## 9. Pendiente técnico conocido

- El pie y la cabecera en interfaz española siguen hablando de «Español para polacos» (catálogo `es` traduce el
  producto polaco). En `/es/curso-de-polaco` conviene un pie neutro o específico del mercado español.
- FAQ con `FAQPage` en JSON-LD: Google sólo muestra ese resultado enriquecido a sitios gubernamentales/sanitarios
  desde 2023, así que no se ha añadido.
