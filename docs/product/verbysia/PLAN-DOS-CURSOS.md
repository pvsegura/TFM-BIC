# Plan: una web, dos cursos

Fecha: 2026-12-14. Estado: propuesta, pendiente de aprobación.

## 1. Problema

La web mezcla cuatro productos sin que el usuario elija claramente uno:

| Curso (idioma que se aprende → idioma de las explicaciones) | Ficheros de contenido                                   | Dónde se ve hoy                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------- |
| Español para polacos (`es`, explicado en `pl`)              | ≈2 680 (A1–B1 en curso, gramática, vocabulario, verbos) | Casi toda la web: home, /kurs-a1, /cennik, /wyzwanie-7-dni, /ksiazka |
| Polaco para hispanohablantes (`pl`, explicado en `es`)      | ≈2 610 (A1–C2, gramática, vocabulario)                  | /es/curso-de-polaco y, escondido, en /inne-kursy                     |
| Polaco para anglohablantes (`pl`, explicado en `en`)        | ≈200 (semilla)                                          | /inne-kursy                                                          |
| Inglés para hispanohablantes (`en`, explicado en `es`)      | ≈40 (semilla)                                           | /inne-kursy                                                          |

Causas del lío:

- **Tres selectores que no se hablan entre sí.** El idioma de la interfaz (banderas, localStorage), el curso de
  cada idioma (`instructionFor` en `services/course-choice.ts`, también localStorage) y el idioma de cada página
  (`?language=`, `/learn/:languageCode`, valor por defecto `"es"` en el código). Por eso, por ejemplo, la página
  de verbos mostraba verbos españoles a quien estudia polaco.
- **El menú es el del producto español.** "Kurs A1", "Cennik", "Książka" y "Wyzwanie 7 dni" solo existen para
  español, pero aparecen igual para quien entra a estudiar polaco.
- **Las secciones de estudio (lecciones, vocabulario, gramática, verbos, fonética, entrenador de memoria) llevan
  su propio selector de idioma**, y en ellas se ven contenidos de cursos que el usuario no ha elegido.
- **La elección vive en el navegador**, no en la cuenta: cambias de dispositivo y vuelves a empezar.

## 2. Opinión sobre la propuesta

De acuerdo con lo esencial: **solo dos cursos, y al elegir uno, solo se ve ese**. El inglés se retira y queda en
el historial de git.

Lo que cambiaría respecto a "dos secciones en el menú principal":

1. **El curso no es una sección del menú, es el contexto de toda la web.** Si "Español para polacos" y "Polaco
   para hispanohablantes" son dos pestañas del menú, debajo sigue habiendo un único menú compartido y el lío
   vuelve a aparecer. Mejor: la portada (`/`) es una puerta con dos botones grandes, y al cruzarla toda la web
   (menú, precios, reto, lecciones, verbos…) pertenece a ese curso. Un enlace discreto "Cambiar de curso" en la
   cabecera permite volver.
2. **El curso decide el idioma de la interfaz.** Quien estudia español es polaco → interfaz en polaco; quien
   estudia polaco es hispanohablante → interfaz en español. Desaparecen las banderas y con ellas la combinación
   absurda "interfaz en inglés + curso de español explicado en polaco". Un selector menos.
3. **El curso va en la URL**, que ya es la convención SEO acordada:
   - Español para polacos: rutas actuales en polaco en la raíz (`/kurs-a1`, `/cennik`…), que ya posicionan.
   - Polaco para hispanohablantes: todo bajo `/es/` (`/es/curso-de-polaco`, `/es/precios`, `/es/aprender/...`).
     Así un enlace compartido abre siempre el curso correcto, sin depender de lo que haya en localStorage.
4. **La elección se guarda en la cuenta** (además de la URL), para que el panel, el entrenador de memoria y los
   correos sepan qué curso sigue el usuario en cualquier dispositivo.

## 3. Modelo objetivo

Un único concepto nuevo en el código: **curso** = (idioma que se aprende, idioma de las explicaciones).

```
course "es-pl"  Español para polacos         interfaz pl   rutas en la raíz   producto de pago
course "pl-es"  Polaco para hispanohablantes interfaz es   rutas bajo /es/    gratis: reto de 7 días y unidad 1
```

- Se declara como dato (un fichero de cursos en `content/`), no con `if` por idioma: el test
  `no-language-branching` lo exige y así un tercer curso futuro solo es contenido nuevo.
- Cada curso declara su prefijo de URL, idioma de interfaz, niveles, si es de pago y qué páginas comerciales tiene
  (precios, reto 7 días, libro).
- La web obtiene el curso activo **de la URL** (`/es/...` → `pl-es`, resto → `es-pl`) mediante un único hook
  `useCourse()`. Todos los hooks de datos (lecciones, vocabulario, gramática, verbos, fonética, memoria) lo usan
  y dejan de aceptar un idioma suelto. Desaparecen `?language=`, los selectores de idioma dentro de las secciones
  y `instructionFor`.
- La API ya filtra por (idioma, `instruction`). Solo hace falta que la web lo pase siempre desde `useCourse()`.

## 4. Fases

Cada fase se puede desplegar sola y deja la web funcionando.

### Fase 0: decisiones (usuario)

- Aprobar este plan y los puntos de la sección 6.

### Fase 1: retirar el inglés

- Etiqueta git `archivo/cursos-ingles` en el commit actual, para recuperarlo cuando se quiera.
- Borrar `content/languages/en/` y el contenido `pl` explicado en `en` (lecciones, gramática, vocabulario,
  fonética con `instructionLanguage: "en"`); `pl/language.json` pasa a `courses: ["es"]`.
- Quitar el inglés como idioma de interfaz (`i18n/en`, bandera) y las páginas que solo servían a esos cursos.
- Comprobar en la base de datos si hay usuarios con progreso en esos cursos (consulta de solo lectura; los datos
  no se borran, solo dejan de mostrarse).
- Arreglar o borrar los tests antiguos que esperan textos en inglés (es la causa de los ~370 fallos de la suite
  y de tener que hacer push con `--no-verify`).

### Fase 2: concepto de curso

- Fichero de cursos + esquema Zod + carga en `packages/data`; tipo `Course` en el dominio.
- `useCourse()` en la web, derivado de la URL; el idioma de interfaz pasa a depender del curso.
- Campo `course` en el perfil del usuario (migración) y endpoint para guardarlo al elegir.

**Hecho (2026-12-14).** `content/courses.json` (validado por `pnpm content:validate`: cada contenido pertenece a
un curso, un único curso en la raíz); `Course` y `validateCourses` en el dominio; la web empaqueta el fichero y
resuelve el curso con `course/courses.ts` (prefijo de URL → curso recordado en el navegador → curso raíz); el idioma
de interfaz es el de las explicaciones del curso; las banderas de la cabecera pasan a ser el selector de curso
(recarga la web en el otro curso); `student_profiles.course_id` (migración `0001_add_course_id`) se guarda con
`PATCH /profile { courseId }`, y al entrar con sesión la página sigue al curso de la cuenta salvo que la URL lo
fije. `/es` redirige a `/es/curso-de-polaco` hasta la fase 3. Las secciones de estudio abren por defecto el idioma
del curso; sus selectores de idioma se quitan en la fase 4.

### Fase 3: portada y navegación

- `/` = portada de elección con dos puertas (texto bilingüe, sin depender del idioma de interfaz). Si el usuario
  ya eligió (cuenta o cookie), va directo a su curso; la portada sigue accesible desde "Cambiar de curso".
- La portada comercial actual en polaco pasa a `/hiszpanski` (o se mantiene en `/` para visitantes con idioma
  polaco: decisión 6.1).
- Menú y pie de página **por curso**: cada curso tiene su propia lista de enlaces, definida en sus textos.
- Eliminar `/inne-kursy` (redirección 301 a la portada) y el selector de banderas.

**Hecho (2026-12-14).** `/` es la portada de elección (bilingüe, `course-chooser-page.tsx`); quien ya eligió en
ese navegador va directo a su curso, y `/?choose` (enlace "Wszystkie kursy · Todos los cursos" del pie) la
mantiene. La portada del curso de español pasa a `/hiszpanski`; la del curso de polaco es `/es/curso-de-polaco`
(campo `home` de `content/courses.json`). Las páginas comerciales del curso de español (`/kurs-a1`, `/cennik`…)
se declaran en `pages` y siempre se ven en su curso, sin cambiar el curso elegido. Junto al logo: el curso activo y
"Zmień kurs / Cambiar de curso", que lleva al otro curso (a su panel con sesión iniciada). Menú y pie por curso en
sus catálogos; las banderas y `/inne-kursy` (301 → `/`) desaparecen.

### Fase 4: secciones de estudio por curso

- Lecciones, vocabulario, mi vocabulario, gramática, verbos, fonética, vídeos, entrenador de memoria, asistente
  IA y panel: todos usan `useCourse()` y muestran solo ese curso. Sin selectores de idioma internos.
- Rutas de estudio del curso polaco bajo `/es/aprender/...` (lecciones, vocabulario, gramática, verbos…); las del
  curso español se quedan en `/learn/...`.
- Logros y progreso: filtrados por el curso activo.

**Hecho (2026-12-14).** Cada curso declara `studyBase` en `content/courses.json` (`/learn` y `/es/aprender`); el router
registra las mismas secciones de estudio bajo cada base (`STUDY_ROUTES`) y todos los enlaces pasan por `learnPath()`.
Quien abre la dirección de estudio de otro curso llega a la misma página bajo la base de su curso (`StudyBase`).
Temario, lecciones, vocabulario, mi vocabulario, fonética, gramática, verbos, vídeos y «Continuar» del panel usan
solo el idioma del curso: los selectores de idioma desaparecen. El servidor sirve `/es/aprender/...` como SPA.
Pendiente: logros y estadísticas de puntos siguen siendo de toda la cuenta (no dependen del idioma).

### Fase 5: páginas comerciales del curso polaco

- Equivalentes en español de lo que necesita: `/es/curso-de-polaco` (ya existe), `/es/preguntas-frecuentes`,
  `/es/contacto`; precios, reto y libro solo si se decide venderlo (6.3).
- Añadirlas a `seo-pages.ts` y al sitemap.

**Hecho (2026-12-15).** Licencias y productos por curso: columna `course_id` en `products` y `licences`
(migración commerce `0003_courses`: lo existente pasa a `es-pl`; productos del curso de polaco en euros: A1 34,90 €,
Premium 11,90 €/mes y 84,90 €/año, A2 y B1 en borrador). Una licencia, Premium incluido, abre solo su curso; el
curso del contenido sale de su idioma (`courses.json`). Páginas `/es/precios`, `/es/preguntas-frecuentes` y
`/es/contacto` con textos propios del curso de polaco; condiciones de venta `regulamin-v2` (dos cursos, licencias
por curso, precios en PLN y EUR) y política de privacidad v3, ambas traducidas al español. Pendiente: crear los
precios en Stripe y poner sus ids en el panel; el administrador elige el curso al conceder una licencia.

### Fase 6: verbos polacos

- Generador en `infrastructure/verbs` para polaco: pares de aspecto (robić / zrobić), presente, pasado por
  género, futuro compuesto y simple, condicional, imperativo, participios, perífrasis (chcę, muszę, mogę, zaczynam
  - infinitivo) y pronunciación, sin audio.
- 100 irregulares + 300 regulares en `content/languages/pl/verbs/`, traducidos al español.
- Los verbos españoles se quedan, solo en el curso de español para polacos.

**Hecho (2026-12-16).** Motor en `infrastructure/verbs/conjugate-pl.mts` (presente, pasado por género, futuro
compuesto y simple, condicional, imperativo, participios), transcripción en `pronounce-pl.mts` (sonorización,
nasales, acento en la penúltima y en la antepenúltima con -libyśmy, -liśmy), autocomprobación de formas y transcripciones conocidas en
`check-engine-pl.mts` y lista de parejas en `verbs-pl.source.mts`; se regenera con
`packages/data/node_modules/.bin/tsx infrastructure/verbs/generate-verbs-pl.mts` (`--list` para revisar las formas
principales sin escribir). Salida: `pl-verbs-irregular.json` (100 parejas) y `pl-verbs-regular.json` (300). Cada
verbo es una pareja imperfectivo / perfectivo con su tabla de cada aspecto y cuatro construcciones (chcę, muszę y mogę
con el perfectivo; zaczynam con el imperfectivo). La página de verbos del curso polaco (`/es/aprender/verbs`) tiene
enlace en el menú y textos propios.

### Fase 7: limpieza y verificación

- Suite completa en verde sin `--no-verify`.
- Pruebas E2E: entrar por cada puerta y comprobar que ninguna página muestra contenido del otro curso.
- Redirecciones de URLs antiguas (`/learn/...?language=pl` → `/es/aprender/...`).

**Hecho (2026-12-16).** Las dos pruebas que fallaban (`user-data-register.test.ts`) eran un hueco real: las tablas de
ventas y del entrenador de memoria no estaban en el registro de datos personales. Ahora se borran con la cuenta (como ya
hacía la cascada) y salen en la descarga de datos (versión 3: `memory` y `purchases`); `admin_audit_log` se
conserva por decisión del propietario, con su motivo y el plazo pendiente de revisión legal
(`docs/privacy/DATA-DELETION-MATRIX.md`). Un enlace antiguo `/learn/…?language=pl` elige el curso de ese idioma y
lleva a la misma página bajo su base, sin el parámetro (`courses.ts`, `study-base.tsx`). `tests/e2e/courses.spec.ts`
entra por cada puerta, recorre las secciones de estudio y comprueba en la red que cada petición pide el idioma del curso.

## 5. Orden y tamaño orientativo

| Fase                       | Tamaño             | Depende de                                       |
| -------------------------- | ------------------ | ------------------------------------------------ |
| 1 Retirar inglés           | medio              | 0                                                |
| 2 Concepto de curso        | medio              | 1                                                |
| 3 Portada y navegación     | medio              | 2                                                |
| 4 Secciones por curso      | grande             | 2                                                |
| 5 Páginas del curso polaco | pequeño-medio      | 3                                                |
| 6 Verbos polacos           | grande (contenido) | 4 (puede hacerse en paralelo desde el principio) |
| 7 Limpieza                 | pequeño            | todas                                            |

## 6. Decisiones (2026-12-14)

1. **Portada**: la entrada con los dos cursos para todos los visitantes.
2. **Modelo comercial igual en los dos cursos**: parte gratuita (reto, primeras unidades) y pago para el curso
   completo, las descargas y el seguimiento del progreso. El curso de polaco necesita por tanto su página de
   precios, botón de compra y textos legales en español (fase 5). Cada curso tiene su propia licencia.
3. **Un usuario puede seguir los dos cursos** con la misma cuenta.
4. **Cursos de inglés**: se borra también el progreso guardado de esos cursos (solo hay una cuenta, la del
   propietario).
5. Rutas del curso polaco: `/es/aprender/...`.

### Cambiar de un curso al otro

- En la cabecera, junto al logo, aparece siempre el curso activo con un enlace "Cambiar de curso" / "Zmień kurs".
- Al pulsarlo se va directamente a la portada del otro curso (o a su panel si hay sesión iniciada): cambian la
  URL (`/…` ↔ `/es/…`), el menú y el idioma de la interfaz. No hace falta volver a iniciar sesión.
- El progreso, las licencias, el vocabulario propio y el entrenador de memoria se guardan por curso: al volver al
  primero, todo sigue donde se dejó.
- La cuenta recuerda el último curso usado: al iniciar sesión se abre ese.
- La portada de dos puertas sigue disponible en `/` para quien quiera elegir desde cero.
