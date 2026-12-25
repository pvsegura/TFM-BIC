# Verbysia — contexto para continuar el proyecto (2026-11-28)

Documento de traspaso para retomar el trabajo en otra sesión de Claude Code (app de escritorio o
CLI) exactamente donde se dejó. Léelo entero antes de tocar nada.

## 1. Qué es el proyecto

- **Verbysia** (www.verbysia.com): plataforma comercial de autoestudio que enseña **español a
  hablantes de polaco**. Empezó como TFM (repo `TFM-BIC`) y el 2026-11-21 pasó a producto.
- Interfaz en polaco (por defecto), inglés y español, con selector de banderas.
- Metodología propia: **Método PUENTE**, con 8 fases por unidad: percibir (perceive), conectar
  (connect), estructurar (structure), sonar (sound), cultura (culture), transformar (transform),
  expresar (express) y repasar (review). Documentos: `docs/product/verbysia/METODO-PUENTE.md`,
  `CURRICULO.md`, `AUDITORIA-Y-PLAN.md`, `PLAN-MODELO-TRADUES.md`, `PLAN-LIBROS.md` y
  `LIBRO-IMPRESION.md`.
- Hay un reto gratuito de 7 días (unidad 0) y después un curso de pago (Stripe, en modo test).
- Cursos de la plataforma:
  - **es-pl** «Hiszpański dla Polaków»: el curso principal, de pago.
  - **pl-es** «Polaco para hispanohablantes»: curso nuevo con la misma metodología PUENTE y sus
    PDF. Por ahora es gratuito (`access: "free"`); falta decidir si será de pago.
  - **pl-en** «Polish for English speakers»: el curso antiguo. Se mantiene, pero hay que adaptarlo
    a PUENTE más adelante.
  - **en-es** «Inglés para hispanohablantes»: el curso antiguo, gratuito.
- **Forma de trabajo acordada:** se alterna una lección de polaco para hispanohablantes con una de
  español para polacos.

## 2. Reglas del usuario (obligatorias)

- **El contenido tiene que estar muy cuidado en todos los niveles.** Los libros deben llegar a las
  páginas previstas creando contenido real, nunca rellenando. El usuario propuso crucigramas
  (autodefinidos), vocabulario temático, tablas de conjugación, verbos irregulares, pronombres y
  derivaciones.
- **Imágenes (desde 2026-11-29): NO usar la API de Gemini ni ninguna API de pago.** Dar al usuario el prompt y la ruta
  (`content/images/<asset>.png`; al llegar, `node infrastructure/images/to-webp.mjs` la pasa a WebP) y él aporta la imagen. Estilo elegido: fotografía realista en color, luz cálida
  (como las de la 4A); las 12 de las unidades 1–3 del A2 se sustituyen. Las ilustraciones no deben contener texto, mapas ni
  carteles.
- **Subir (push):** solo cuando el usuario lo diga explícitamente en ese turno («sube con
  --no-verify»). La autorización no se arrastra a turnos siguientes. Hace falta `--no-verify`
  porque unos 370 tests web antiguos esperan la interfaz en inglés.
- **Commits locales en cada paso**, terminados con
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Secretos:** nunca leer los `.env` ni mostrar claves. La clave de Gemini la lee solo el script,
  desde `.env.media.local` (fuera de git). Los secretos de Stripe nunca se escriben en el chat.
- **Pagos reales desactivados** hasta que exista una cuenta de Stripe polaca y se revisen los
  textos legales. No se abrirá cuenta española.
- **El curso no debe mandar al alumno a apuntarse a otra escuela o curso.** Las misiones usan
  situaciones neutras: hotel, oficina, intercambio, etc.
- **Carpeta `/docs`:** nunca dejar archivos sueltos en la raíz; usar subcarpetas temáticas.
- **Comunicación:** el usuario escribe en español. Hay que avisar si un test falla y no afirmar
  nunca que algo se ejecutó si no se hizo.
- **No revisar Jenkins ni Sonar** salvo que el usuario lo pida.

## 3. Stack y despliegue

- Monorepo pnpm, Node 24, TypeScript 6:
  - `apps/api`: Fastify.
  - `apps/web`: React + Vite + TanStack Query + Tailwind.
  - `packages/contracts`: Zod.
  - `packages/domain`, `packages/application`, `packages/data`: Drizzle + Neon Postgres.
- Arquitectura limpia/hexagonal.
- **Guardia contra ramas por idioma**
  (`packages/data/src/content/no-language-branching.test.ts`): el código de producción no puede
  contener nombres de idioma ni comparar códigos literales. Solo se permite en `i18n/`, y los datos
  van en ficheros de contenido.
- **Rama de trabajo:** `chore/rename-to-verbysia`. Se avanza `main` en fast-forward, y **Render
  despliega `main`** automáticamente con Docker (`infrastructure/docker/app.Dockerfile`). El
  `.dockerignore` excluye `infrastructure` salvo `!infrastructure/web`.
- Las migraciones de producción las ejecuta el usuario: `pnpm.cmd db:migrate` con la URL
  `tfm_migrator` de Neon.
- Cada tipo de fichero estático nuevo en `apps/web/public` debe añadirse a `CONTENT_TYPES` en
  `apps/api/src/web/web-app.ts`; si no, el servidor no arranca.
- **Particularidades de la máquina (Windows):**
  - No hay Python; usar node para los scripts.
  - Los heredoc con apóstrofes fallan: escribir los scripts con la herramienta Write.
  - Los argumentos no ASCII en la shell se estropean.
  - El pre-commit ejecuta lint-staged y el pre-push ejecuta todo Vitest.

## 4. Modelo de contenido (ficheros, no BD)

- `content/languages/{lang}/language.json`. Polaco tiene `"courses": ["en", "es"]`: la primera
  entrada es el curso por defecto.
- Lecciones en `content/languages/{lang}/levels/{level}/content/*.json`, con estos campos:
  - `id`, `order`, `unit`, `instructionLanguage`, `title`, `description`, `blocks` (máximo 150
    bloques) y, opcionalmente, `access`.
  - Tipos de bloque: `section` (con `phase`), `explanation`, `example`, `dialogue`, `table` (sin
    celdas vacías; usar «—»), `comparison`, `pitfall`, `reading`, `culture`, `mission`, `summary`
    e `image`. Para `image`, el asset debe estar en `content/images/` y en `credits.json`.
- Ejercicios en `.../exercises/*.json`. Un fichero por ejercicio, con
  `book: {unit, number, phase, lines?}`.
  - Tipos: `multiple-choice`, `true-false`, `text-answer`, `matching` (izquierda y derecha únicas),
    `ordering` (elementos únicos), `gap-fill` (un `___` por hueco) y `open-writing` (cuenta como
    hecho si respeta el número de palabras).
  - Los números de cuaderno son únicos por (idioma, idioma de instrucción, nivel).
  - Los intentos se guardan en modo solo-añadir; **no cambiar el id** de un ejercicio publicado.
- Validación: `pnpm content:validate`. Tests de contenido:
  `pnpm --filter @verbysia/data exec vitest run src/content`.
- Varios cursos por idioma:
  - Las rutas `/content` y `/lessons` aceptan `instruction`; `resolveCourse(language, requested)`
    está en domain.
  - La web envía el curso elegido: `apps/web/src/services/course-choice.ts` lo guarda en
    localStorage con la clave `verbysia-course:{lang}`. Si no hay elección, se usa el idioma de la
    interfaz.
  - La página «Nuestros cursos» (`other-courses-page.tsx`) lista los cursos de
    `apps/web/src/i18n/courses.ts`, cada uno con el nombre en el idioma de quien lo estudia.
- Enlaces cortos (para los QR de los libros): `GET /k/{lang}[-{instr}]-{level}/{unit}[/{phase|number}]`
  responde con un 302.
- Índice de páginas de los libros: `GET /books/:course`, a partir de `content/books/{course}.json`
  (por ejemplo `es-a1.json` o `pl-es-a1.json`). Si no existe, prueba `{lang}-{level}`.

## 5. Flujo para escribir una unidad

1. Escribir la lección JSON completa con la plantilla PUENTE. Referencias:
   `es-unit-5-my-day.json` y `es-unit-6-likes.json` (español), `pl-es-unit-1-hello.json` y
   `pl-es-unit-1-countries.json` (polaco). Estructura:
   - section perceive + explicación de las 3 escuchas + imagen + diálogo de 10–13 líneas;
   - section connect + tablas de vocabulario + explicación «Łącz i zapamiętuj» o «Une y memoriza»
     (asociaciones);
   - section structure + explicaciones, tablas, comparación con la L1 y 2–5 `pitfall`;
   - section sound;
   - section culture + `reading` + `culture`;
   - section express + `mission` (6 pasos) + `summary` (frases y canDo).
2. Escribir un script de ejercicios en `infrastructure/content-authoring/` usando `ex-kit.mjs`:
   - `kit(unit, lessonId, startOrder, {language, instruction, level})` y los métodos
     `mc/tf/ta/match/order/gap/write`, más `save()`;
   - `renumber(unit, {language, instruction})` asigna los números del cuaderno en orden PUENTE;
   - `planImages([...])` añade el prompt a `content/images/plan.json`.
   - Cada lección lleva unos 35 ejercicios repartidos entre todas las fases.
3. Ejecutar `node infrastructure/content-authoring/<script>.mjs`.
4. Pedir la foto al usuario (prompt + nombre `<asset>.png`), guardarla en `content/images`, añadir su
   entrada en `credits.json` y ejecutar `node infrastructure/images/to-webp.mjs`: la convierte a WebP
   y cambia el nombre donde se use. Nunca usar la API de pago.
5. Ejecutar `npx prettier --write` sobre los ficheros nuevos, luego `pnpm content:validate` y los
   tests de contenido.
6. Generar los libros:
   - español: `packages/data/node_modules/.bin/tsx infrastructure/book/generate-books.mts --level a1`;
   - polaco: añadir `--language pl --instruction es`.
   - Salida en `infrastructure/book/out/a1/` (Paged.js + puppeteer-core + iconos Tabler; textos del
     libro por idioma en `infrastructure/book/book-i18n.mts`).
   - Vista previa de páginas: `cd infrastructure/book/out && ../../../packages/data/node_modules/.bin/tsx preview.mts a1/<fichero>.html 74,75 <prefijo>`.
     El número de página se busca en `content/books/*.json`.
7. Commit local.

## 6. Estado actual

### Español para polacos (A1 = 13 unidades: 0 = reto de 7 días y 1–12, dos lecciones por unidad)

- **Hechas con la plantilla completa:**
  - unidad 1 (alfabeto, países, números);
  - unidad 2 (familia, cumpleaños);
  - unidad 3 (lugares, direcciones);
  - unidad 4 (bar, restaurante);
  - unidad 5 (mi día, la semana);
  - **unidad 6A «¿Qué te gusta?»** (`es-unit-6-likes`, order 150);
  - **unidad 6B «¿Quedamos?»** (`es-unit-6-plans`, order 155): deportes, invitar/aceptar/rechazar,
    poder/querer/saber (no sé vs no puedo), quedar/quedarse, enlace entre palabras. Unidad 6: 83
    ejercicios. `ir a + infinitivo` se dejó para la unidad 9, como dice el currículo;
  - repaso de las unidades 1–3.
- **Pendientes:**
  - unidades 7–12 (ahora son lecciones finas de unos 10 bloques que hay que reescribir: shopping,
    home, weather, getting-around, health…);
  - unidad 0;
  - repasos tras las unidades 6, 9 y 12;
  - examen final.
- Hay apéndices de gramática (17 temas) y de vocabulario temático (hotel, viajes, profesiones,
  comida, cuerpo, calendario, adjetivos), además de crucigramas.
- **Unidad 7A** «¿Me lo pruebo?» (`es-unit-7-shopping` reescrita, order 160): ropa, colores, este/ese/aquel,
  quedar, lo/la/los/las, números hasta 1000.
- **Unidad 7B** «¿Me pone un kilo?» (`es-unit-7-market`, order 165): Mercado Central de Valencia,
  cantidades con de, mucho/poco, otro, precios con céntimos, hiato. Unidad 7: 83 ejercicios.
- **Unidad 8A** «Se alquila piso» (`es-unit-8-home` reescrita, order 170): hay/está, preposiciones de lugar,
  comparativos, primer/tercer piso, la x.
- **Unidad 8B** «¿Qué estás haciendo?» (`es-unit-8-moving-in`, order 175): estar + gerundio, ser/estar,
  ¡Qué…! Unidad 8: 80 ejercicios.
- **Unidad 9A** «¿Qué tiempo va a hacer?» (`es-unit-9-weather` reescrita, order 180): hace/está/hay,
  tengo frío, ir a + infinitivo, acentos regionales.
- **Unidad 9B** «¿Qué vas a hacer en vacaciones?» (`es-unit-9-holidays`, order 185): pensar / tener ganas de /
  me gustaría, a / en / de en viajes, -ísimo. Unidad 9: 80 ejercicios.
- **Unidad 10A** «¿Cómo llego en metro?» (`es-unit-10-getting-around` reescrita, order 190): metro de Madrid, billetes,
  imperativo tú/usted (regular e irregular), llámame/dígame, subir a / bajar en, tardar. 37 ejercicios nuevos + 12 antiguos.
- **Unidad 10B** «Un billete para Sevilla» (`es-unit-10-train`, order 195): taquilla de Atocha y taxi en Sevilla, horas de
  24 h, salir de / llegar a / durar, imperativo + lo/la/los/las/me (guárdelo, lléveme), por/para, sinalefa. Unidad 10: 87 ejercicios.
- **Unidad 11A** «¿Qué le pasa?» (`es-unit-11-health` reescrita, order 200): Ola en el centro de salud con gripe; cuerpo,
  doler, tener/estar con síntomas, desde / desde hace, tener que / deber, ¡que se mejore!, médico/medico. 37 nuevos + 12 antiguos.
- **Unidad 11B** «¿Tiene algo para la garganta?» (`es-unit-11-pharmacy`, order 205): farmacia y hábitos sanos; ¿tiene algo
  para…?, se impersonal (se toma, se necesita receta), deberías / te recomiendo / lo mejor es, dejar de / empezar a, acento de
  paracetamol/hospital/doctor. Unidad 11: 85 ejercicios.
- **Unidad 12** «Un fin de semana en Valencia» (`es-unit-12-review` reescrita, order 210): tarea final A1, reserva de hotel,
  ¿te apetece? / ¿qué te parece si?, mapa A1 (ser/estar/hay/tener, verbos tipo gustar, tiempos), repaso de sonidos, Valencia.
  32 ejercicios nuevos + 16 antiguos + **repaso 10–12** (24, `es-r1012-*`, order 1000+). Unidad 12: 72 ejercicios.
- **Examen final A1** (`es-unit-12-exam`, unidad 12, order 215; `es-exam-a1-*`, 38 ejercicios, fase review, order 2000+):
  lectura (12), auditiva (8, diálogos como transcripción), gramática (16), escritura (2) y oral (misión); 60 puntos, aprobado 60 %.
  El generador del Zeszyt imprime la hoja de examen (lecciones cuyo id termina en `-exam`: textos e instrucciones, sin los
  diálogos de la parte auditiva) en página nueva antes de las preguntas.
- Libros A1: Podręcznik **202 páginas** y Zeszyt **170** (con la unidad 0 en plantilla PUENTE; el Podręcznik pasa del objetivo 170–190). Objetivo: unas 170–190 y 160–180.

### Polaco para hispanohablantes (pl-es)

- **Al mismo nivel que español (unidades 1–6 con la plantilla completa + repaso 1–3):**
  - 1A «Cześć! Mam na imię…» (order 1080) y 1B «Skąd jesteś?» (1085);
  - 2A «To moja rodzina» (1090) y 2B «Wszystkiego najlepszego!» (1095: números hasta 100, fechas);
  - 3A «Co jest w okolicy?» (1100: jest/są, nie ma, w/na + locativo) y 3B «Jak dojść do…?» (1105:
    iść/jechać, do + genitivo, transporte); repaso 1–3 (24 ejercicios, fase review, con la 3B);
  - 4A «Poproszę kawę» (1110: acusativo, chciałbym/chciałabym, złoty) y 4B «Co pan poleca?» (1115:
    jeść/pić, dieta, smakować);
  - 5A «Mój dzień» (1120: się, la hora) y 5B «W tym tygodniu» (1125: días, musieć/móc);
  - 6A «Co lubisz robić?» (1130: lubić/podobać się, grać w/na) y 6B «Umówmy się!» (1135:
    umieć/wiedzieć/znać/móc, iść na).
  - 7A «Ile kosztuje ta kurtka?» (1140: szukam + genitivo, ten/tę, pasować, go/ją/je) y 7B «Poproszę kilo
    ziemniaków» (1145: cantidades + genitivo singular y plural, deka, 2–4 / 5+); unidad 7: 69 ejercicios.
  - 8A «Parapetówka» (1150: stoi/leży/wisi, nad/pod/między + instrumental, comparativos -szy,
    na drugim piętrze) y 8B «Przeprowadzka» (1155: imperativo ty/wy, postawić/położyć/powiesić,
    właśnie + presente); unidad 8: 70 ejercicios.
  - 9A «Jaka będzie pogoda?» (1160: pogoda, jest mi zimno, będzie + infinitivo, gwara góralska) y 9B «Gdzie jedziesz
    na wakacje?» (1165: nad morze / w góry, futuro perfectivo, na + duración, jechać/jeździć); unidad 9: 68.
  - 10A «Którym tramwajem dojadę?» (`pl-es-unit-10-transport`, 1170: tranvía de Cracovia, billetes y kasownik,
    wsiąść do / wysiąść przy / przesiąść się na, imperativo perfectivo, niech pan/pani + futuro, ą/ę ante consonante); 36 ejercicios.
    10B «Dwa bilety do Warszawy» (`pl-es-unit-10-train`, 1175: Pendolino Cracovia–Varsovia, horario 24 h, z peronu
    trzeciego / przy peronie trzecim, opóźniony o, números con godzina/minuta/bilet, wziąć taksówkę, rz → sz tras p/t/k);
    unidad 10: 73 ejercicios.
  - 11A «Co panu dolega?» (`pl-es-unit-11-health`, 1180: Javier con gripe, boli / bolą mnie, mieć/być con síntomas,
    od + genitivo, powinien/powinna, dosis, e-recepta y L4, acento klinika/muzyka); 37 ejercicios.
    11B «Czy jest coś na gardło?» (`pl-es-unit-11-pharmacy`, 1185: farmacia y vida sana, envases + genitivo, bierze się +
    acusativo, radzę ci / warto / lepiej, zacząć / przestać + imperfectivo, morsowanie y działka, w → f tras sorda); unidad 11: 73.
  - 12 «Weekend w Gdańsku» (`pl-es-unit-12-weekend`, 1190: tarea final A1, hotel za dobę, masz ochotę na / może + futuro /
    chodźmy, mapa de casos y tiempos, Trójmiasto) + **repaso 10–12** (24, `pl-es-r1012-*`); unidad 12: 58 ejercicios.
  - **Examen final A1** (`pl-es-unit-12-exam`, 1195; `pl-es-exam-a1-*`, 38 ejercicios): mismo formato que el de español.
  - Personajes fijos: Javier (español en una oficina de Cracovia), Kasia, Tomek, Ola, Lucía.
  - Ejercicios por unidad: 1 = 55, 2 = 76, 3 = 95 (con repaso), 4 = 73, 5 = 71, 6 = 72.
- **Apéndices explicados en español:** vocabulario temático (15 categorías `es-*`, 389 entradas,
  `pl-es-vocabulary-a1.mjs`) y gramática (20 temas `pl-es-ref-*`, `pl-es-grammar-a1.mjs`).
  Los crucigramas de polaco mantienen Ą, Ę, Ł… (`CROSSWORD_KEEPS_LETTERS` en `book-i18n.mts`).
- **Libros pl-es A1 (para Lulu):** Podręcznik **214 páginas** y Zeszyt **184** (con la unidad 0 nueva; por encima del objetivo 170–190 / 160–180).
- **Repasos hechos** en los dos cursos: 1–3, 4–6 (con la 6B) y 7–9 (con la 9B), fase review; scripts
  `a1-review-*.mjs` y `pl-es-a1-review-*.mjs`. En español los repasos usan order desde 1000 para no chocar.
  La explicación de un ejercicio no puede coincidir con el texto de una opción (test de presentación).
- **A1 completo en los dos cursos** (unidades 1–12 con plantilla PUENTE y repasos 1–3, 4–6, 7–9, 10–12).
- Exámenes finales A1 hechos en los dos cursos (2026-11-29).
- **Unidad 0 (reto de 7 días)** (2026-11-29): en español, los 7 días `es-day-*` reestructurados con la plantilla PUENTE
  compacta (imagen por día, tablas, pitfalls, sonido, cultura, misión, resumen) + 28 ejercicios nuevos (escucha, cultura,
  escritura); unidad 0 = 140 ejercicios. En polaco, unidad 0 nueva `pl-es-day-1…7` (orders 1010–1070, gratis) generada por
  `pl-es-a1-unit-0.mjs` (lecciones y 84 ejercicios). La página pública del reto sigue apuntando solo al curso de español.
- **A2 empezado (2026-11-29).** Plan de 12 unidades de los dos cursos en `CURRICULO.md`. Hecha la unidad 1A en los dos:
  `es-a2-unit-1-experiences` (pretérito perfecto, order 10, script `a2-unit-1a.mjs`) y `pl-es-a2-unit-1-experiences`
  (pasado polaco con género, order 1010, script `pl-es-a2-unit-1a.mjs`), 36 ejercicios cada una.
  - El español A2 se escribe en **draft** (`ex-kit` con `status: "draft"`) porque el nivel sigue `planned`; al terminar
    el A2: pasar todo a `published` y `a2` a `available` en `content/languages/es/language.json` (y actualizar
    `shipped-content.test.ts`). El polaco A2 ya está `available` (curso pl-en), así que pl-es se publica directamente.
  - Libros A2 en borrador: `generate-books.mts --level a2 --drafts`.
  - Unidad 1B hecha en los dos (2026-11-29): `es-a2-unit-1-today` (order 15) y `pl-es-a2-unit-1-today` (order 1015),
    37 ejercicios cada una; la 1B polaca introduce ya los primeros perfectivos (już / jeszcze nie / właśnie).
    Libros A2 con la unidad 1: 24 / 20 páginas en los dos cursos.
  - Unidad 2A hecha en los dos: `es-a2-unit-2-weekend` (order 20, indefinido regular + fui/hice/tuve/estuve) y
    `pl-es-a2-unit-2-weekend` (order 1020, aspecto en la narración), 36 y 37 ejercicios. Libros A2: 32 / 28 páginas.
  - Unidad 2B hecha en los dos: `es-a2-unit-2-biography` (order 25; lectura Clara Campoamor) y
    `pl-es-a2-unit-2-biography` (order 1025; lectura Skłodowska-Curie), 36 ejercicios cada una. Libros A2: 38 / 34 páginas.
  - Unidad 3A hecha en los dos: `es-a2-unit-3-today-yesterday` (order 30, contraste perfecto / indefinido) y
    `pl-es-a2-unit-3-on-the-way` (order 1030, iść/chodzić, jechać/jeździć y prefijos), 37 y 36 ejercicios.
    Libros A2: es 44 / 42, pl-es 46 / 42 páginas.
  - Unidad 3B y repaso 1–3 hechos en los dos: `es-a2-unit-3-trip` (order 35, País Vasco + lectura Camino de Santiago)
    y `pl-es-a2-unit-3-trip` (order 1035, Wrocław + lectura Mazury), 36 ejercicios cada una; repasos `es-a2-r13-*`
    (order 1000+) y `pl-es-a2-r13-*` (order 9900+), 24 cada uno. Libros A2: es 50 / 48, pl-es 52 / 48 páginas.
  - Unidad 4A escrita en los dos: `es-a2-unit-4-childhood` (order 40, imperfecto) y `pl-es-a2-unit-4-childhood`
    (order 1040, imperfectivo de costumbre, nie było), 37 y 36 ejercicios. Imágenes aportadas por el usuario (fotos en color,
    `source: "own"` en credits.json).
  - Unidad 4B escrita en los dos: `es-a2-unit-4-then-now` (order 45, antes/ahora, ya no, seguir + gerundio; Turia) y
    `pl-es-a2-unit-4-then-now` (order 1045, kiedyś/teraz, już nie/nadal, coraz więcej; Varsovia), 37 cada una.
    Imágenes: fotos del usuario. Decisión del usuario: cuando la escena es casi igual, los dos cursos comparten foto
    (la 3A polaca usa `a2-u3-late.png` y la 4B polaca `a2-u4-then-now.png`). `a2-pl-u3-trip.png` sigue siendo dibujo de Gemini.
  - Unidad 5A escrita en los dos: `es-a2-unit-5-hotel` (order 50, quería, del… al…, faltar; Granada) y
    `pl-es-a2-unit-5-hotel` (order 1050, chciałbym/chciałabym, ordinales en genitivo, brakuje; Cracovia), 37 cada una.
    Comparten la foto del usuario `a2-u5-hotel.png`.
  - Unidad 5B escrita en los dos: `es-a2-unit-5-what-happened` (order 55, imperfecto de fondo + indefinido de hechos,
    mientras/cuando; lectura «El día del apagón» 28-4-2025) y `pl-es-a2-unit-5-what-happened` (order 1055, aspecto en el
    relato, nagle; lectura «Zima stulecia»), 37 cada una. Foto compartida del usuario `a2-u5-lost-wallet.png`.
  - Unidad 6A escrita en los dos: `es-a2-unit-6-job-interview` (order 60, desde / desde hace, llevar + gerundio, saber/poder)
    y `pl-es-a2-unit-6-job-interview` (order 1060, być + instrumental, jako + nominativo, od + genitivo, umieć/móc), 37 cada
    una. Foto compartida del usuario `a2-u6-interview.png`.
  - Unidad 6B y repaso 4–6 escritos en los dos: `es-a2-unit-6-office` (order 65, teléfono, estar + gerundio, correo formal
    con dos puntos) y `pl-es-a2-unit-6-office` (order 1065, teléfono, presente + właśnie, correo formal con coma), 37 cada
    una; repasos `es-a2-r46-*` y `pl-es-a2-r46-*`, 24 cada uno. Foto compartida del usuario `a2-u6-office.png`.
    Nota: el validador no admite saltos de línea en los textos; usar « / ».
  - Unidad 7A escrita en los dos: `es-a2-unit-7-gift` (order 70, lo/la/le, se lo, a personal) y `pl-es-a2-unit-7-gift`
    (order 1070, dativo, mu/jej/im y go/ją/je, alternancias), 37 cada una. Foto compartida del usuario `a2-u7-gift.png`.
    Regla de tests: si una respuesta aceptada tiene ó/ł/ż…, la primera aceptada debe llevar ese diacrítico.
  - Unidad 7B escrita en los dos: `es-a2-unit-7-exchange` (order 75, otro sin un, el mismo, cambiar por, quedar) y
    `pl-es-a2-unit-7-exchange` (order 1075, wymienić na, inny / ten sam, pasować, za + adjetivo), 37 y 36 ejercicios.
    Foto compartida del usuario `a2-u7-exchange.png`.
  - Unidad 8A escrita en los dos: `es-a2-unit-8-compare` (order 80, más/menos… que, tan/tanto… como, mejor/peor, más de) y
    `pl-es-a2-unit-8-compare` (order 1080, -szy/-ejszy/bardziej, niż/od, tak samo… jak, alternancias), 37 cada una.
    Foto compartida del usuario `a2-u8-compare.png`.
  - Unidad 8B escrita en los dos: `es-a2-unit-8-records` (order 85, el más… de, -ísimo, lo mejor; quiz: Teide, Ebro/Tajo, Botín)
    y `pl-es-a2-unit-8-records` (order 1085, naj-, w/na/z, jeden z + gen. pl.; Wisła, Śniardwy, UJ), 37 cada una. Foto
    compartida del usuario `a2-u8-quiz.png` (texto de la pizarra desenfocado). Ojo: el id de un ejercicio no puede contener la respuesta (test).
  - Unidad 9A escrita en los dos: `es-a2-unit-9-summer-plans` (order 90, futuro simple regular/irregular, ir a, pensar + inf.,
    si + presente + futuro, dentro de; agosto, operación salida, el pueblo, Camino del Norte) y `pl-es-a2-unit-9-summer-plans`
    (order 1090, będę + inf. vs perfectivo pojadę, zamierzam + inf., jeśli + futuro, za + ac.; majówka, 15 de agosto, Mazury,
    schroniska; Tomek decide quedarse en Varsovia), 37 cada una. Foto compartida del usuario `a2-u9-plans.png`.
  - Unidad 9B escrita en los dos: `es-a2-unit-9-future` (order 95, futuro en predicciones, seguro que / creo que / a lo mejor,
    creo que no + futuro, esperar + inf., sin cuando + futuro; sabré/querré/pondré/valdrá; noche de San Juan, Hogueras de Alicante)
    y `pl-es-a2-unit-9-future` (order 1095, przyjdę/przyjadę/znajdę/wezmę, na pewno/chyba/może, kiedy + futuro, mam nadzieję, że;
    prz → [pš]; noc Kupały, wianki, kwiat paproci, andrzejki), 37 / 36. Repasos 7–9 (24 + 24: es order 1000 en 9B, pl 9900).
    Foto compartida del usuario `a2-u9-san-juan.png` (playa de mar: la escena pl pasa en el Báltico).
  - Unidad 10A escrita en los dos: `es-a2-unit-10-recipe` (order 100, paella con Marta: imperativo vosotros y lavaos, imperativo +
    uno/dos pronombres dámelo/dáselos, se en recetas, no se toca; tilde dámelo/cortadlo; gazpacho, Albufera, socarrat) y
    `pl-es-a2-unit-10-recipe` (order 1100, placki con Kasia: imperativo ty/wy/my desde la forma oni, weź/obierz, aspecto y nie +
    imperfectivo con genitivo, recetas en infinitivo; ó en pokrój/posól; mizeria, pyry/grule, placek po węgiersku), 37 / 36.
    Fotos del usuario (una por curso): `a2-u10-paella.png` y `a2-pl-u10-placki.png`. Libros A2: 136 / 134.
  - Unidad 10B escrita en los dos: `es-a2-unit-10-market` (order 105, cumpleaños de Marta: queda/quedan + poco, algún/ningún y
    doble negación, uno/una en lugar del sustantivo, envases, cuarto y mitad; melodía de enumeración y de «¿… o …?»; Mercadona,
    mercado municipal, jamón a cuchillo) y `pl-es-a2-unit-10-market` (order 1105, imieniny de Kasia: números + sustantivo 1 / 2–4
    (dwa/dwie) / 5+ y 12–14, zostało/zostały y jest/są con números, trochę/kilka/parę + genitivo, deko; e móvil bułek/jajek;
    niedziele handlowe, Żabka, Hala Mirowska), 37 / 36. Fotos del usuario (una por curso): `a2-u10-market.png` y
    `a2-pl-u10-market.png`. Libros A2: 144 / 140.
  - Unidad 11A escrita en los dos: `es-a2-unit-11-complaints` (order 110, restaurante en Valencia: fórmulas de queja, estar + estado
    de la comida, demasiado invariable/concordado, bastante en sus dos sentidos, muy ≠ demasiado; -ado → -ao coloquial; agua del grifo
    gratis desde 2022, pan en la cuenta, invita la casa) y `pl-es-a2-unit-11-complaints` (order 1110, Kazimierz: za + adj., za dużo /
    za mało + genitivo, dość en sus dos sentidos, bardzo ≠ za; s + consonante sin e; napiwek, kranówka, książka skarg i wniosków),
    37 / 36. Foto compartida del usuario: `a2-u11-complaint.png`. Libros A2: 150 / 146.
  - Unidad 11B escrita en los dos: `es-a2-unit-11-favours` (order 115, Ola pide favores antes de ir a Polonia: escala de cortesía
    tú/usted, condicional regular e irregular, ¿te importa + inf. / si + presente? y la respuesta «no, no me importa», ¿puedo…?,
    ¿me dejas…?, rechazo con es que…; podía/podría y tenía/tendría al oído; comunidad de vecinos, portero, ya veremos) y
    `pl-es-a2-unit-11-favours` (order 1115, Kasia pide favores antes de ir a España: condicional completo por género, mógłbym/
    mogłabym, byłaby pani tak miła i…, czy mogę…?, pożyczyć komuś / od kogoś; acento zro-BI-li-by-śmy; bloki, vocativo pani Halino),
    36 / 36. Foto compartida del usuario: `a2-u11-favour.png`. Libros A2: 156 / 150.
  - Unidad 12A escrita en los dos (tarea final A2): `es-a2-unit-12-stay` (order 120, Piotr y Marta planean la visita de los
    padres de Piotr en octubre: mapa de tiempos A2, yo que tú + condicional, deberías, podríais, ¿sería posible…?; nombres de
    lugares Jerez/Girona/Alhambra/Málaga; puentes, 9 y 12 de octubre, entradas de la Alhambra, EKUZ; correo de reserva) y
    `pl-es-a2-unit-12-stay` (order 1120, Kasia y Javier planean la visita de los padres de Javier en mayo: aspecto en pasado y
    futuro, na twoim miejscu + condicional, powinieneś/powinnaś, do/w/nad + caso; Łódź/Szczecin/Bydgoszcz/Zakopane; majówka,
    Wieliczka, PKP Intercity, złoty; mail formal con z poważaniem), 36 / 36. Repasos 10–12 (24 + 24: es order 1000 en 12A,
    `es-a2-r1012-*`; pl 9900, `pl-es-a2-r1012-*`); unidad 12: 60 / 60. Foto compartida del usuario: `a2-u12-plan.png`.
  - Unidad 12B = examen final A2 en los dos (modelo propio, no oficial, 60 puntos, aprobado 36 y mitad por parte):
    `es-a2-unit-12-exam` (order 125, `es-exam-a2-*`, 38 ejercicios, order 2000+: correo de Ola desde Cracovia, pueblo de Teruel
    antes y ahora, oferta de camarero en Alicante; tienda/devolución, receta de tortilla por radio, previsión del tiempo) y
    `pl-es-a2-unit-12-exam` (order 1125, `pl-es-exam-a2-*`, 38 ejercicios, order 14000+: correo de Kasia desde Barcelona, wieś
    na Podlasiu, oferta de kelner en Sopot; kurtka, placki por radio, pogoda). Sin foto. Unidad 12: 98 / 98.
  - A2 COMPLETO en los dos cursos y PUBLICADO en es (2026-12-01): lecciones y ejercicios de es A2 en "published" (sin
    campo access → nivel de pago: lo abren COURSE_A2 y Premium), a2 "available" en `content/languages/es/language.json`,
    shipped-content.test.ts actualizado, scripts `a2-*.mjs` ya sin status draft, portada (CourseLevels) con A2 disponible
    y texto «A2 jest już dostępny w aplikacji» en la página del curso A1. Pendiente comercial: producto/precio COURSE_A2 en
    Stripe y página /kurs-a2 (no existe). Siguiente contenido: B1.
    Subido a `main` y comprobado en la API de producción (a2 "available").
- **B1 (desde 2026-12-02):** temario detallado de los dos cursos en CURRICULO.md. Regla: nada de subjuntivo ni imperativo
  negativo antes de su unidad (2 y 3), salvo fórmulas fijas.
  - Unidad 1A escrita en los dos (misma anécdota: comer en la boda equivocada): `es-b1-unit-1-anecdotes` (order 10, draft;
    pluscuamperfecto, cuatro tiempos en un relato, había impersonal / auxiliar, equivocarse de; hiato había / diptongo
    historia; bodas, interrumpir al escuchar) y `pl-es-b1-unit-1-anecdotes` (order 1010; aspecto en el relato, anterioridad
    con już / jeszcze nie / wcześniej / zanim, wejść / wyjść / podejść / odejść, usiąść; w → f; gorzko, chleb i sól), 36 / 36.
    Foto compartida del usuario: `b1-u1-wedding.png`.
  - Unidad 1B escrita en los dos (misma historia: pasos en la cocina de una casa rural; era una cabra): `es-b1-unit-1-mystery`
    (order 15, draft; estaba / estuve + gerundio, iba a, estar a punto de, mientras / en cuanto / hasta que, antes de /
    después de / al + infinitivo; melodía con pausa; los amantes de Teruel) y `pl-es-b1-unit-1-mystery` (order 1015; duración
    / resultado, mieć + infinitivo, gdy tylko / aż / zanim, po + loc., przed + instr., który básico; krz / skrz; pan
    Twardowski), 36 / 36. Foto compartida del usuario: `b1-u1-goat.png`.
  - Unidad 2A escrita en los dos (despedida con una caja de deseos): `es-b1-unit-2-wishes` (order 20, draft; Sofía se va a
    Cracovia: subjuntivo presente regular e irregular, querer / esperar que, ojalá, ¡que…!, espero volver / que vuelvas;
    llegue / busque / empiece; uvas, que aproveche) y `pl-es-b1-unit-2-wishes` (order 1020; Ania se va a Valencia: żeby +
    pasado, mam nadzieję, że + futuro, życzyć + dat. + gen., oby, niech; pronunciar szczęścia; opłatek, połamania pióra),
    36 / 36. Foto compartida del usuario: `b1-u2-wishes.png`.
  - Unidad 2B escrita en los dos (una carta escrita con diez años al yo del futuro): `es-b1-unit-2-dreams` (order 25, draft;
    cuando / en cuanto / hasta que / mientras + subjuntivo frente a costumbre y pasado, si + presente, no sé cuándo + futuro,
    subjuntivo de poder / dormir / sentir / pedir; cuándo tónico / cuando átono; Gordo, emancipación, cuando las ranas críen
    pelo) y `pl-es-b1-unit-2-dreams` (order 1025; futuro en las dos partes, dopóki / dopóki nie / aż, zanim, aspecto con kiedy,
    zostać + instr., marzyć o + loc.; ą final; roczek, kaktus), 36 / 36. Foto compartida del usuario: `b1-u2-letter.png`.
  - Unidad 3A escrita en los dos (un amigo con insomnio y dos consejeros que no se ponen de acuerdo): `es-b1-unit-3-advice`
    (order 30, draft; recomendar / aconsejar / sugerir que + subjuntivo o infinitivo, es mejor + inf. / que + subj., fuerza del
    consejo; b y g suaves; tila, siesta, consultorio) y `pl-es-b1-unit-3-advice` (order 1030; radzić + dat. + inf. / żeby,
    lepiej / najlepiej / ważne, warto / trzeba / można, aspecto en los consejos; ś + consonante; melisa, syrop z cebuli),
    36 / 36. Foto compartida del usuario: `b1-u3-advice.png`.
  - Unidad 3B escrita en los dos (la vecina de la 11B de A2 deja su loro, que repite secretos): `es-b1-unit-3-rules` (order 35,
    draft; imperativo negativo en todas las personas, hazlo / no lo hagas, está prohibido / no + inf., ten cuidado con;
    habléis / comáis; refranes con imperativo negativo) y `pl-es-b1-unit-3-rules` (order 1035; powiedz / nie mów, aviso en
    perfectivo nie zgub / nie zapomnij, proszę nie, nie wolno, zakaz + gen.; acento NIE mów / nie MÓWcie; refranes), 36 / 36.
    Repasos 1–3 (24 + 24: `es-b1-r13-*`, order 1000+; `pl-es-b1-r13-*`, 9900+). Foto compartida del usuario: `b1-u3-parrot.png`.
  - En Windows, un comando de shell muy largo no se ejecuta: lecciones y scripts se escriben con la herramienta de archivos.
  - Unidad 4A escrita en los dos (reencuentro en el aeropuerto con flores y celos; sigue la historia de la 2A):
    `es-b1-unit-4-emotions` (order 40, draft; Sofía vuelve en Fallas; emoción + inf. / que + subjuntivo, me alegro de que, que
    hayas venido, ponerse + adj.; haya / allá / hayáis; ninot indultat) y `pl-es-b1-unit-4-emotions` (order 1040; Ania vuelve
    en Navidad; że + indicativo frente a żeby, caso de cada emoción, jest mi + adverbio; posición de się; umbral, flores
    impares), 36 / 36. Foto compartida pendiente del usuario: `b1-u4-airport.png` (prompt en b1-unit-4a.mjs). El 2026-12-08 se quitó el bloque `image` de las dos lecciones para poder desplegar (el build de Render falla con una imagen que no existe); al recibirla, volver a añadir el bloque (tras la primera `explanation`, alt en el commit «content(b1): drop pending 4A image»). Antes:
    tenerla: la lección pl está en "published".
  - Unidad 4B escrita en los dos (el primo se queda una semana en casa del que estaba celoso; continúa la 4A):
    `es-b1-unit-4-relationships` (order 45, draft; Javier y Kuba: carácter, ser / estar con adjetivos que cambian de sentido,
    caer bien como gustar, se recíproco, parecerse a / en, un poco solo con defectos; x y cc; pandilla, majo) y
    `pl-es-b1-unit-4-relationships` (order 1045; Tomek y Pablo: się / siebie / sobie / sobą, nawzajem, nudny / znudzony,
    lubić / podobać się, podobny do; ś en się / siebie, s en sobie / sobą; znajomy / kolega / kumpel / przyjaciel,
    bruderszaft), 36 / 36. Fotos compartidas del usuario: `b1-u4-airport.png` (4A) y `b1-u4-flatmates.png` (4B), añadidas el 2026-12-13.
  - Unidad 5A escrita en los dos (discusión en un bar sobre el cambio de hora; pierden el último metro / tranvía):
    `es-b1-unit-5-opinions` (order 50, draft; creo que + ind. / no creo que + subj., es verdad que + ind. / no es verdad que +
    subj., valoraciones es normal / absurdo / una pena que + subj., estar de acuerdo con / en, depende de; melodía es verdad
    que…, pero…; tertulias, España con la hora de Europa central desde 1940, con el debate sobre el motivo) y
    `pl-es-b1-unit-5-opinions` (order 1050; uważam / myślę, że; nie sądzę, że / żeby; valoraciones con że; mieć rację / nie
    mieć racji; zgadzać się z / co do; plural masculino personal zmęczeni / mili / dobrzy / wysocy; Polacy, dobrzy; voto del
    Parlamento Europeo de 2019), 36 / 36. Foto `b1-u5-debate.png` aportada por el propietario (2026-12-19), bloque de imagen en los dos cursos.
  - Unidad 5B escrita en los dos (junta de vecinos de una casa antigua sin ascensor; el vecino del bajo no quiere pagar,
    gana el sí 7–3): `es-b1-unit-5-debate` (order 55, draft; por un lado / por otro, en primer lugar…, además, encima,
    pero / sin embargo / en cambio, aunque + ind., por eso / así que / por lo tanto, es decir, en resumen; lo bueno / lo
    malo es que; melodía de enumeración ↗…↘; comunidad de vecinos, presidente obligatorio por elección, turno o sorteo,
    Aquí no hay quien viva, La que se avecina) y `pl-es-b1-unit-5-debate` (order 1055; Cracovia; z jednej / z drugiej
    strony, po pierwsze, poza tym, jednak, natomiast, chociaż / mimo że, mimo + gen., dlatego / więc / zatem, to znaczy,
    podsumowując; być za + instr. / przeciw + dat.; pasado -li / -ły, mieli / miały; acento na-TO-miast; spółdzielnia vs
    wspólnota, votos por cuota (art. 23 ustawa o własności lokali), panie Zbyszku, Alternatywy 4), 36 / 36. Foto `b1-u5-meeting.png` del usuario añadida el 2026-12-13 (compartida).
  - Unidad 6A escrita en los dos (un décimo / cupón compartido entre cuatro amigos; cada uno sueña qué haría; al final,
    reintegro en España / dos aciertos sin premio en Polonia): `es-b1-unit-6-imagine` (order 60, draft; condicional
    regular e irregular, yo que tú / yo en tu lugar, deberías / podrías / podríamos; situaciones imaginarias con con / sin
    / en, SIN oraciones con si + subj. imperfecto, que son de B2; comería / comía; Lotería de Navidad: 22 de diciembre,
    décimo 20 €, Gordo 400 000 € al décimo, retención del 20 % por encima de 40 000 €, reintegro, el Niño) y
    `pl-es-b1-unit-6-imagine` (order 1060; condicional hombre / mujer / plural -li / -ły, gdyby + persona + pasado, by
    móvil, na twoim miejscu, moglibyśmy; acento del plural en la 4.ª sílaba desde el final, wyGRAlibyśmy; Lotto de
    Totalizator Sportowy mar / jue / sáb 22:00, kumulacja, totek, «Gdyby babcia miała wąsy…»), 36 / 36. Foto `b1-u6-lottery.png` del usuario añadida el 2026-12-13 (compartida).
  - Unidad 6B escrita en los dos (amigos esperando en la estación a Javier, que está en otra estación / en los buses):
    `es-b1-unit-6-guesses` (order 65, draft; futuro de probabilidad estará / serán las diez / tendrá unos…, habrá +
    participio, seguro que / debe de / a lo mejor + ind. / quizás / puede que + subj., deber de vs deber, ¿y si…?; acento
    estaRÁ vs estaBA; Atocha y Chamartín con alta velocidad, control de equipaje, «estoy llegando») y
    `pl-es-b1-unit-6-guesses` (order 1065; Kraków Główny y los buses a Zakopane; pewnie / chyba / może / raczej / na
    pewno, musi + inf. y musiał + inf. de deducción, z / ze + cifra, może mieć ze… lat; chyba, pewnie, raczej;
    kwadrans akademicki, «zaraz będę»), 36 / 36. Foto `b1-u6-station.png` del usuario añadida el 2026-12-13
    (compartida).
  - Repaso 4–6: `b1-review-4-6.mjs` (24, es-b1-r46-_, order 1000+ en la unidad 6) y `pl-es-b1-review-4-6.mjs` (24,
    pl-es-b1-r46-_, order 9900+), fase review, con los ejercicios de la 6B.
  - Aviso 2026-12-13: hay trabajo de otra sesión sin commit en la misma carpeta (tablas de verbos en
    content/languages/es/verbs, API, web). content:validate falla por el tamaño de esas tablas; no son mías. Hacer
    commit solo de rutas propias, nunca `git add -A`.
  - Unidad 7A escrita en los dos (la compañera de piso transmite los mensajes que llegaron mientras la otra estaba sin
    batería; equívoco final: «te quiere… devolver el libro» / «czy wyjdziesz za… z jego psem»):
    `es-b1-unit-7-messages` (order 70, draft; dice que + mismo tiempo, cambio de personas y posesivos, pregunta si / qué,
    dice que / pide que + subjuntivo, recordar, avisar, mandar recuerdos / de tu parte; si / sí, que / qué; teléfono
    escacharrado, audios, casero; lectura en presente para no adelantar el estilo indirecto en pasado de la 7B) y
    `pl-es-b1-unit-7-messages` (order 1070; mówi, że; pyta, czy / co; prosi, żebyś + pasado; kazać + inf.; przekazać,
    pozdrawiać / przekażę; wyjść za kogoś vs wyjść z psem; że, żeby, czy; głuchy telefon, pani en el colegio), 36 / 36.
    Foto `b1-u7-messages.png` aportada por el propietario (2026-12-19), bloque de imagen en los dos cursos.
  - Unidad 7B escrita en los dos (al día siguiente de una primera cita, la protagonista cuenta la conversación; giro:
    el chico es primo de un amigo y llama en ese momento): `es-b1-unit-7-conversation` (order 75, draft; me dijo que +
    imperfecto, perfecto/indefinido → pluscuamperfecto, futuro → condicional, va a → iba a, me preguntó si / cuándo,
    hoy → aquel día, mañana → al día siguiente; las peticiones en pasado se citan en directo porque que + imperfecto de
    subjuntivo es B2; llamará / llamaría / llamaba; quedar, cita, invitar, dos besos; lectura de los abuelos) y
    `pl-es-b1-unit-7-conversation` (order 1075; el tiempo NO cambia: powiedział, że pracuje; pracował cambia el sentido;
    zapytał mnie o + acus.; żeby + pasado; jutro → następnego dnia; poznać / znać, chodzić z kimś, randka / wizyta;
    ł y acento de powiedziała, -liśmy; flores en número impar, verificado con matiz «para mucha gente»), 36 / 36.
    Foto `b1-u7-date.png` aportada por el propietario (2026-12-19), bloque de imagen en los dos cursos.
  - Unidad 8A escrita en los dos (la protagonista escribe a un alojamiento para un viaje de empresa y un compañero
    corrige su borrador demasiado informal): `es-b1-unit-8-formal` (order 80, draft; Estimada señora: con dos puntos,
    Le escribo para…, ¿Podría…?, ¿Sería posible…?, le ruego que + subj., quisiera como fórmula fija, usted / su / le,
    para / antes de / sin + inf. frente a para que / antes de que / sin que + subj.; d final de usted; D. / Dña.;
    se evitó le agradecería que y quisiéramos, que son imperfecto de subjuntivo de B2) y `pl-es-b1-unit-8-formal`
    (order 1080; Szanowna Pani, con coma, Pan / Pani / Państwo + 3.ª persona y mayúscula, zwracam się z prośbą o,
    w sprawie, w związku z, uprzejmie proszę o, sustantivos -anie / -enie + genitivo, aby, zanim / przed + instr.,
    dysponować + instr.; prz; títulos en vocativo, obiadokolacja; sin pasiva, que es la unidad 11), 36 / 36.
    Foto `b1-u8-email.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 8B escrita en los dos (un sofá comprado por internet llega tarde y manchado; la protagonista escribe la
    reclamación con ayuda de un amigo): `es-b1-unit-8-complaint` (order 85, draft; estructura de la reclamación, me pongo
    en contacto con ustedes, les adjunto… para que, solicito que + subj., hasta que / en cuanto / después de que + subj.
    en futuro e indicativo en pasado, sin no tras hasta que; -ción / -ciones; hojas de reclamaciones, 14 días de
    desistimiento, OMIC) y `pl-es-b1-unit-8-complaint` (order 1085; reklama ≠ reklamacja, niniejszym, żądać / domagać
    się + genitivo, dopóki NIE + futuro perfectivo y genitivo de negación, jak tylko, po + locativo de sustantivo
    verbal, fechas en genitivo, ą = om / on; 14 días para responder o la reclamación se da por aceptada, verificado con
    UOKiK 2026-12-16; rzecznik konsumentów; sin pasiva), 36 / 36.
    Foto `b1-u8-sofa.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 9A escrita en los dos (la protagonista busca piso con una amiga; los eufemismos de los anuncios; el piso
    ideal está enfrente de la amiga): `es-b1-unit-9-flat` (order 90, draft; busco un piso que tenga / he visto uno que
    tiene, no hay ninguno que, ¿hay alguno que…?, respuesta en indicativo, que / donde / en el que / con quien sin
    repetir pronombre; habitación = dormitorio, exterior / interior; r / rr; fianza de un mes y honorarios de agencia a
    cargo del propietario desde la Ley de vivienda 2023) y `pl-es-b1-unit-9-flat` (order 1090; który concuerda en
    género y número con el sustantivo y toma el caso de su función: które, którego, którym, którą, której, którzy;
    coma obligatoria; szukać + genitivo; sin subjuntivo, condicional opcional (miałoby); pokoje cuentan el salón;
    kamienica / blok; kaucja, czynsz administracyjny, najem okazjonalny, prowizja), 36 / 36.
    Foto `b1-u9-flat.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 9B escrita en los dos (la protagonista registra su residencia de ciudadana de la UE con un amigo; la
    funcionaria y los tópicos de los papeles): `es-b1-unit-9-papers` (order 95, draft; se impersonal y pasivo, se
    necesita / se necesitan, se alquilan, sin sustantivo en singular, se busca a + personas, letreros, 3.ª plural sin
    sujeto: dicen que, me han llamado; x, j y g ante e / i; certificado de registro con cita previa, EX-18 y tasa
    790-012, padrón aparte, verificado en sede.policia.gob.es 2026-12-16) y `pl-es-b1-unit-9-papers` (order 1095;
    się impersonal con verbo SIEMPRE en singular y acusativo, wypełnia się dwa formularze; potrzebny / potrzeba +
    genitivo; mówią, dzwonili; ensordecimiento urząd, podpis, wojewódzki; registro ante el wojewoda en persona,
    zaświadczenie para el PESEL, zameldowanie aparte, Profil Zaufany, verificado en gov.pl 2026-12-16), 36 / 36.
    Repaso 7–9 (24 + 24): `b1-review-7-9.mjs` (`es-b1-r79-*`) y `pl-es-b1-review-7-9.mjs` (`pl-es-b1-r79-*`).
    Foto `b1-u9-office.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos (en la lección es el funcionario pasó a ser Funcionaria, como en la foto).
  - Unidad 10A escrita en los dos (entrevista de trabajo; el defecto «soy perfeccionista» y uno de verdad):
    `es-b1-unit-10-interview` (order 100, draft; hace… que / desde hace / llevar + gerundio con presente, desde +
    fecha, hace = «temu» con pasado, acabar de; puesto, sueldo bruto anual, 14 pagas, contrato indefinido; sinalefa)
    y `pl-es-b1-unit-10-interview` (order 1100; od + genitivo con presente, temu detrás, przez + periodo cerrado;
    aspecto proceso / resultado con prefijos na-, prze-, z-; właśnie + perfectivo; etat, umowa o pracę / zlecenie,
    sueldo mensual, na rękę; rz ensordecida tras consonante), 37 / 37.
    Foto `b1-u10-interview.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 10B escrita en los dos (el padre jubilado que pinta, deja de fumar y vuelve a estudiar):
    `es-b1-unit-10-changes` (order 105, draft; dejar de, volver a, empezar a, ponerse a, seguir + gerundio, seguir
    sin, ya no / todavía; jubilarse, mudarse, cambiar de; g / gu / ü; universidades de mayores) y
    `pl-es-b1-unit-10-changes` (order 1105; przestać / zacząć + infinitivo IMPERFECTIVO, znowu, nadal / dalej /
    wciąż, już nie; participio en -ąc con el mismo sujeto; ą ante c = on, ante ł = o; UTW, jubilación 60 / 65), 36 / 37.
    Aviso de test: si una respuesta aceptada lleva ó/ą/ł…, la PRIMERA debe llevar diacrítico (shipped-exercises).
    Foto `b1-u10-painter.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 11A escrita en los dos (noticias del domingo: el cuadro robado y olvidado en un taxi, la línea que «se
    inaugura en mayo», la amiga premiada): `es-b1-unit-11-news` (order 110, draft; pasiva con ser en presente,
    indefinido, perfecto y futuro, concordancia, por, participios irregulares, titulares sin ser, ser vs estar +
    participio, pasiva solo en registro formal; d intervocálica y -ado > -ao; Telediario 15:00 y 21:00) y
    `pl-es-b1-unit-11-news` (order 1110; zostać / być + participio -any / -ony / -ty, concordancia y plural
    masculino personal, przez + acusativo, -no / -to con acusativo, titulares; dzi / zi / ni), 36 / 37.
    Noticias inventadas (lo dice el propio texto). Un fallo aislado de load-content-catalog (orden de ficheros)
    pasó al repetir: parece carga de la máquina, no contenido.
    Foto `b1-u11-news.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 11B escrita en los dos (reunión de vecinos: parque o aparcamiento en la plaza vacía; el calor, los
    mayores, los niños; gana el parque): `es-b1-unit-11-worries` (order 115, draft; lo que… es…, donde, quien tras
    preposición y «quien = el que», porcentajes con artículo, la mitad / un tercio / la mayoría con concordancia
    doble, me preocupa que + subjuntivo presente; contenedores de colores; refugios climáticos y toldos; c / s y
    seseo) y `pl-es-b1-unit-11-worries` (order 1115; to, co con co declinado: czego, o czym; gdzie; kto…, ten…;
    porcentajes y números ≥ 5 con genitivo y verbo en singular (-ło), procent invariable, większość / połowa;
    martwi mnie, że + indicativo; cinco fracciones de basura, smog, rada osiedla, budżet obywatelski), 36 / 36.
    Foto `b1-u11-meeting.png` aportada por el propietario (2026-12-16), bloque de imagen en los dos cursos.
  - Unidad 12A (tarea final «un reportaje sobre tu ciudad») escrita en los dos: `es-b1-unit-12-report` (order 120,
    draft; Ola escribe sobre Cracovia para la web de la agencia: plaza del Mercado, Lonja de los Paños reconstruida
    en el s. XVI, hejnał, Wawel, Kazimierz, obwarzanek IGP 2010; mapa de herramientas B1 por unidad, os recomiendo
    que + subjuntivo, estructura titular / entradilla / párrafos, exónimos Cracovia, Varsovia, Vístula) y
    `pl-es-b1-unit-12-report` (order 1120; Lucía escribe sobre Valencia: Turia desviado tras la riada de 1957 y parque
    de unos 9 km, Lonja de la Seda, Tribunal de las Aguas los jueves, paella de pollo y conejo, Fallas UNESCO 2016;
    polecam, żebyście + pasado, warto, estilo indirecto sin cambio de tiempo, w Walencji / na Majorce), 37 / 37.
    Repaso 10–12 (24 + 24): `b1-review-10-12.mjs` (`es-b1-r1012-*`) y `pl-es-b1-review-10-12.mjs` (`pl-es-b1-r1012-*`).
    Se quitó del diálogo es una autocorrección con «recomendaría que subiera» (imperfecto de subjuntivo = B2).
    Aviso: el modelo de un ejercicio write debe cumplir sus propios minWords / maxWords (content:validate).
    Fotos `b1-u12-krakow.png` (es) y `b1-u12-valencia.png` (pl) aportadas por el propietario (2026-12-16), bloques de imagen en su sitio.
  - Unidad 12B (examen final B1, modelo propio, no oficial) escrita en los dos: `es-b1-unit-12-exam` (order 125, draft;
    `b1-exam.mjs`, 38 ejercicios `es-exam-b1-*`, start 2000) y `pl-es-b1-unit-12-exam` (order 1125; `pl-es-b1-exam.mjs`,
    38 `pl-es-exam-b1-*`, start 14000). Mismo formato que el 12B de A2: 3 textos (carta al director sobre pisos
    turísticos, cambio de vida a los cincuenta, anuncio de habitación) / 12 preguntas, 3 audios (mensaje de voz en
    estilo indirecto, noticia local en pasiva, entrevista de trabajo) / 8, 16 de gramática B1, 2 redacciones y misión
    oral; 60 puntos, aprobado con 36 y la mitad en cada parte. Sin imperfecto de subjuntivo en el es (se quitó un
    «si alguien me hubiera dicho»). Sin foto: el examen no lleva imagen, como en A2.
  - B1 COMPLETO en los dos cursos (unidades 1–12), con todas sus fotos (las de 5A, 7A y 7B llegaron el 2026-12-19).
  - Keep-alive de Render: el propietario creó un monitor externo gratuito que llama a https://www.verbysia.com/health
    cada 5 minutos (2026-12-19); se borró el workflow de GitHub Actions `keep-alive.yml`, que apenas se ejecutaba.
  - B2 empezado (2026-12-19). Plan de 12 unidades por curso en CURRICULO.md (sección B2). Carpetas nuevas
    `content/languages/{es,pl}/levels/b2`. Unidad 1A en los dos: `es-b2-unit-1-hypotheses` (order 10, draft; Ola, Marta y
    Piotr juegan a «¿qué harías si…?» en la sobremesa y Ola duda con una oferta en Valencia; imperfecto de subjuntivo
    -ra / -se, si + imp. subj. + condicional frente a si + presente, fuera = ser / ir, hablara / hablará) y
    `pl-es-b2-unit-1-hypotheses` (order 1010; Kasia, Tomek y Lucía en Cracovia, oferta en Varsovia; gdyby para presente
    y pasado irreal, gdyby nie + nominativo, jeśli / jak frente a gdyby), 36 / 36, scripts `b2-unit-1a.mjs` y
    `pl-es-b2-unit-1a.mjs`. Libros nuevos es-b2 y pl-es-b2 (generados con --drafts).
    OJO: la lección pl está en DRAFT porque shipped-content.test.ts exige al menos 4 contenidos publicados para
    marcar pl b2 como available. Cuando haya 4 lecciones pl B2 (1A, 1B, 2A, 2B): pasar status a published en sus
    scripts y lecciones, poner b2 "available" en content/languages/pl/language.json y actualizar ese test
    (A1-B2 available, C1-C2 planned).
    Sin bloque de imagen: las fotos de B2 se hacen al final (ver abajo).
  - Unidad 1B en los dos: `es-b2-unit-1-wishes` (order 15, draft; lunes de lluvia en la agencia, Ola espera la
    respuesta de Valencia; ojalá + presente / imperfecto de subjuntivo, me gustaría / preferiría / sería genial que +
    imp. subj. frente a infinitivo, ¡quién pudiera!, lo + adjetivo; lectura de Ewa, polaca en Sevilla) y
    `pl-es-b2-unit-1-wishes` (order 1015, draft; Lucía y Tomek en la oficina de Cracovia; oby frente a szkoda, że y
    gdyby tylko / gdyby tak, chciałbym, żeby, marzy mi się + nominativo, marzenie ściętej głowy; lectura de Carmen,
    malagueña en Gdansk), 36 / 36, scripts `b2-unit-1b.mjs` y `pl-es-b2-unit-1b.mjs`.
  - FOTOS DE B2: el propietario decidió (2026-12-19) hacerlas todas al final de B2. Las lecciones van sin bloque de
    imagen y los prompts quedan en planImages de los scripts es (plan.json). Pendientes: `b2-u1-sobremesa.png` (1A),
    `b2-u1-monday.png` (1B), `b2-u2-phone.png` (2A), `b2-u2-boxes.png` (2B), `b2-u3-night-call.png` (3A), `b2-u3-esmorzaret.png` (3B), `b2-u4-terrace.png` (4A), `b2-u4-cafe-news.png` (4B), compartidas por los dos cursos; `b2-u5-albufera.png` (5A es), `b2-u5-kazimierz.png` (5A pl), `b2-u5-keys.png` (5B es), `b2-u5-warsaw-flat.png` (5B pl), `b2-u6-san-juan.png` (6A es), `b2-u6-wianki.png` (6A pl), `b2-u6-office.png` (6B es), `b2-u6-office-pl.png` (6B pl), `b2-u7-canas.png` (7A es), `b2-u7-piwko.png` (7A pl), `b2-u7-letter.png` (7B es), `b2-u7-letter-pl.png` (7B pl), `b2-u8-lunch.png` (8A es), `b2-u8-lunch-pl.png` (8A pl), `b2-u8-patio.png` (8B es), `b2-u8-patio-pl.png` (8B pl), `b2-u9-lab.png` (9A es), `b2-u9-lab-pl.png` (9A pl), `b2-u9-rumour.png` (9B es), `b2-u9-rumour-pl.png` (9B pl), `b2-u10-deal.png` (10A es), `b2-u10-deal-pl.png` (10A pl), `b2-u10-router.png` (10B es), `b2-u10-router-pl.png` (10B pl), `b2-u11-terrace.png` (11A es), `b2-u11-terrace-pl.png` (11A pl), `b2-u11-debate.png` (11B es), `b2-u11-debate-pl.png` (11B pl), `b2-u12-article.png` (12A es), `b2-u12-article-pl.png` (12A pl), una por curso.
  - Unidad 2A en los dos: `es-b2-unit-2-requests` (order 20, draft; Ola cuenta a Marta la llamada de Valencia: le dan
    el trabajo; correlación de tiempos pidió / quería / recomendó que + imp. subj., decir que + indicativo (información)
    frente a + subjuntivo (orden), te pido que + presente; preaviso, empadronarse, Ruzafa) y
    `pl-es-b2-unit-2-requests` (order 1020, draft; Lucía y la oferta de Varsovia; prosić kogoś / kazać, radzić komuś,
    zależy mi na tym, żeby; imperativo → żeby + pasado con el aspecto de la prohibición; że / żeby; preaviso polaco
    por antigüedad, świadectwo pracy, «Mordor na Domaniewskiej»), 36 / 36, scripts `b2-unit-2a.mjs` y
    `pl-es-b2-unit-2a.mjs`. Foto pendiente (al final de B2): `b2-u2-phone.png`, compartida.
  - Unidad 2B en los dos: `es-b2-unit-2-frustrations` (order 25, draft; Ola y Javier hacen cajas y encuentran su
    cuaderno del primer mes; me molestaba / me sorprendió / esperaba / no creía que + imp. subj., para que / sin que,
    creía que + indicativo frente a no creía que + subjuntivo, ya era hora de que; lectura «Lo que nadie me explicó»)
    y `pl-es-b2-unit-2-frustrations` (order 1025; Lucía y Tomek; sentimientos con że + indicativo, żeby para deseo /
    fin / duda, nie sądziłam, żeby; sonrisas, narzekanie, «Stara bieda»), 36 / 36, scripts `b2-unit-2b.mjs` y
    `pl-es-b2-unit-2b.mjs`. Foto pendiente (al final de B2): `b2-u2-boxes.png`, compartida.
  - PL B2 PUBLICADO (2026-12-19): con 4 lecciones (1A, 1B, 2A, 2B) los cuatro scripts pl-es-b2 y sus lecciones pasan a
    "published"; `content/languages/pl/language.json` b2 = "available"; shipped-content.test.ts ahora espera A1-B2
    available y C1-C2 planned; pie de página es: «Temario A1–B2». Las lecciones pl B2 siguientes ya van "published".
  - Unidad 3A en los dos: `es-b2-unit-3-regrets` (order 30, draft; primera semana de Ola en Valencia: alquiló sin ver
    el piso y abajo hay un bar; pluscuamperfecto de subjuntivo y condicional compuesto, si hubiera…, habría… y
    pasado → presente, ojalá hubiera frente a ojalá haya, debería haber; LAU: salida a los 6 meses con 30 días, fianza)
    y `pl-es-b2-unit-3-regrets` (order 1030, published; Lucía en Varsovia con un pub abajo; żałuję, że…, powinienem
    był / powinnam była + infinitivo, trzeba było, mogłaś + infinitivo, gdybym para el pasado; umowa na czas
    określony, kaucja, cisza nocna), 36 / 36, scripts `b2-unit-3a.mjs` y `pl-es-b2-unit-3a.mjs`. Foto pendiente:
    `b2-u3-night-call.png`, compartida.
  - Unidad 3B en los dos: `es-b2-unit-3-appearances` (order 35, draft; Ola y Nuria en el esmorzaret de la oficina de
    Valencia; como si + imperfecto / pluscuamperfecto de subjuntivo, como si nada, ¡como si fuera tan fácil!, parece que
    / no parece que, da la impresión de que, se nota que, de haberlo sabido) y `pl-es-b2-unit-3-appearances` (order
    1035, published; Lucía y Ewa en Varsovia; jakby / jak gdyby + pasado con terminaciones, jak gdyby nigdy nic,
    wyglądać na + acusativo, sprawiać wrażenie, widać, że, niby; pan / pani, przejść na ty, tłusty czwartek), 36 / 36,
    scripts `b2-unit-3b.mjs` y `pl-es-b2-unit-3b.mjs`. Foto pendiente: `b2-u3-esmorzaret.png`, compartida.
  - Repaso B2 1–3 (24 + 24, fase review, con los ejercicios de la 3B): `b2-review-1-3.mjs` (start 1000) y
    `pl-es-b2-review-1-3.mjs` (start 9900).
  - Unidad 4A en los dos: `es-b2-unit-4-processes` (order 40, draft; Marta visita a Ola en Valencia y duerme en el
    sofá; lleva cuatro meses buscando trabajo; llevar + gerundio, llevar sin + infinitivo, llevar + participio con
    concordancia, ir / andar / acabar + gerundio, desde hace; currículo, prácticas, enchufe, paro / SEPE) y
    `pl-es-b2-unit-4-processes` (order 1040, published; Kasia visita a Lucía en Varsovia; od + genitivo + presente,
    prefijos po-, prze-, wy- się, na- się, roz- się, za-, do-; mieć plecy, urząd pracy, klauzula RODO), 36 / 36,
    scripts `b2-unit-4a.mjs` y `pl-es-b2-unit-4a.mjs`. Foto pendiente: `b2-u4-terrace.png`, compartida.
  - Unidad 4B en los dos: `es-b2-unit-4-reactions` (order 45, draft; Marta cuenta su entrevista en la empresa de Ola;
    echarse a, romper a, estar a punto de (sin negación), darle a alguien por, tener + participio con concordancia,
    tengo entendido, dejar + participio; ¡No me digas!, ¡Menos mal!) y `pl-es-b2-unit-4-reactions` (order 1045,
    published; la entrevista de Kasia en Varsovia; verbos de movimiento con w-, wy-, prze-, do-, pod-, od-, z- y sus
    preposiciones, usos figurados (wpaść na pomysł, dojść do wniosku…), o mało nie / prawie, wybuchnąć śmiechem,
    mieć + participio; okres próbny), 36 / 36, scripts `b2-unit-4b.mjs` y `pl-es-b2-unit-4b.mjs`. Foto pendiente:
    `b2-u4-cafe-news.png`, compartida.
  - Unidad 5A en los dos: `es-b2-unit-5-concessions` (order 50, draft; Marta ya vive en Valencia y planea con Ola y
    Nuria el puente de mayo en la Albufera; aunque + indicativo (hecho) / presente de subjuntivo (posibilidad o
    «nos da igual») / imperfecto de subjuntivo (irreal), a pesar de (que), aun así vs aún; paella valenciana, garrofó,
    El Palmar) y `pl-es-b2-unit-5-concessions` (order 1050, published; Kasia ya vive en Varsovia y planea la majówka
    en Kazimierz Dolny con Lucía y Ewa; chociaż / mimo że, nawet jeśli + futuro, nawet gdyby / choćby + pasado con
    terminación, mimo + genitivo, mimo to, co prawda… ale; kogut, wąwozy, 1 y 3 de mayo), 36 / 36, scripts
    `b2-unit-5a.mjs` y `pl-es-b2-unit-5a.mjs`. Fotos pendientes: `b2-u5-albufera.png` (es) y `b2-u5-kazimierz.png`
    (pl), ambos prompts en `b2-unit-5a.mjs`.
  - Unidad 5B en los dos: `es-b2-unit-5-insistence` (order 55, draft; Marta negocia con la agencia el piso de Ruzafa
    y consigue que los honorarios los pague el propietario (Ley 12/2023); por mucho / más que + subjuntivo o
    indicativo, por muy + adjetivo + que, por mucho/a + sustantivo + que, pase lo que pase / digan lo que digan /
    sea como sea, aun + gerundio, y eso que + indicativo; garantía adicional máx. 2 meses) y
    `pl-es-b2-unit-5-insistence` (order 1055, published; Kasia negocia la prowizja en Mokotów del 100 % al 50 %;
    choćby + nie wiem jak / ile + pasado, bez względu na to, -kolwiek, i tak, a przecież, żądać + genitivo; najem
    okazjonalny, protokół zdawczo-odbiorczy), 36 / 36, scripts `b2-unit-5b.mjs` y `pl-es-b2-unit-5b.mjs`. Fotos
    pendientes: `b2-u5-keys.png` (es) y `b2-u5-warsaw-flat.png` (pl), ambos prompts en `b2-unit-5b.mjs`.
  - Unidad 6A en los dos: `es-b2-unit-6-changes` (order 60, draft; noche de San Juan en la Malvarrosa con Lucas, amigo
    de Marta del instituto; ponerse / volverse / hacerse / quedarse + adjetivo, convertirse en, llegar a ser, ¿Qué fue
    de…?, quedarse de piedra; siete olas, quemar papeles) y `pl-es-b2-unit-6-changes` (order 1060, published; Wianki
    junto al Vístula con Tomek, amigo de Lucía de Cracovia; zostać / stać się + instrumental, stać się / zrobić się +
    adjetivo, zrobiło się ciemno, zmienić się w, verbos de una palabra posiwieć, wyłysieć, schudnąć, zwariować; Noc
    Kupały, kwiat paproci), 36 / 36, scripts `b2-unit-6a.mjs` y `pl-es-b2-unit-6a.mjs`. Fotos pendientes:
    `b2-u6-san-juan.png` (es) y `b2-u6-wianki.png` (pl), ambos prompts en `b2-unit-6a.mjs`.
  - Unidad 6B en los dos: `es-b2-unit-6-ser-estar` (order 65, draft; primera semana de Marta en la empresa de Ola;
    pares ser / estar atento, despierto, verde, negro, orgulloso, interesado, delicado, vivo, estar para impresión
    (¡qué alto estás!), ser para el lugar de eventos (la cena es en…), estar de baja / de vacaciones; jornada
    intensiva) y `pl-es-b2-unit-6-impressions` (order 1065, published; primera semana de Kasia; wydawać się,
    okazać się + instrumental, okazało się, że, uchodzić za / uważać za + acusativo, być na zwolnieniu / w delegacji,
    odbywać się vs znajdować się; L4, impreza integracyjna, wczasy pod gruszą), 36 / 36, scripts `b2-unit-6b.mjs`
    y `pl-es-b2-unit-6b.mjs`. Repaso 4–6: `b2-review-4-6.mjs` (24, start 1000) y `pl-es-b2-review-4-6.mjs` (24,
    start 9900). Fotos pendientes: `b2-u6-office.png` (es) y `b2-u6-office-pl.png` (pl), prompts en `b2-unit-6b.mjs`.
  - Unidad 7A en los dos: `es-b2-unit-7-colloquial` (order 70, draft; cañas en Ruzafa con Dani, el becario;
    currar, pasta, flipar, molar, ser un rollo, estar hecho polvo, echar la bronca, una pasada; muletillas o sea, en
    plan, es que, ¿sabes?, bueno, pues; tú / usted; habla rápida pa', to', -ao) y `pl-es-b2-unit-7-colloquial`
    (order 1070, published; piwko junto al Vístula con Kuba, el becario; spoko, kasa, padnięty, harować, masakra,
    czad, ochrzan; muletillas no (= sí), wiesz, w sensie, generalnie, jakby, kurczę; diminutivos piwko, kawka,
    momencik; ty / Pan; alcohol prohibido en la calle), 36 / 36, scripts `b2-unit-7a.mjs` y `pl-es-b2-unit-7a.mjs`.
    Fotos pendientes: `b2-u7-canas.png` (es) y `b2-u7-piwko.png` (pl), prompts en `b2-unit-7a.mjs`.
  - Unidad 7B en los dos: `es-b2-unit-7-formal` (order 75, draft; Marta escribe al Ayuntamiento por el ruido de la
    terraza del bar; nominalización la apertura / el cierre / la instalación; no obstante, asimismo, dado que, por
    consiguiente, a fin de (que); EXPONE / SOLICITA; solicitar / rogar que + subjuntivo; sede electrónica, registro de
    entrada) y `pl-es-b2-unit-7-formal` (order 1075, published; Lucía escribe al Urząd Dzielnicy Mokotów por el
    ogródek del pub; formas en -no / -to stwierdzono, zgłoszono; ponadto, jednakże, z uwagi na, w związku z
    powyższym, w celu; uprzejmie proszę o + acusativo; Dotyczy:, Z poważaniem, Załączniki; ePUAP, Profil Zaufany,
    UPO; Straż Miejska), 36 / 36, scripts `b2-unit-7b.mjs` y `pl-es-b2-unit-7b.mjs`. Lucía firma «Lucía Martínez»
    como en B1. Fotos pendientes: `b2-u7-letter.png` (es) y `b2-u7-letter-pl.png` (pl), prompts en `b2-unit-7b.mjs`.
  - Unidad 8A en los dos: `es-b2-unit-8-idioms` (order 80, draft; comida en la oficina, Carlos y la moto del
    cuñado; tomar el pelo, costar un ojo de la cara, meter la pata, ponerse rojo, haber gato encerrado, estar como una
    cabra, hablar por los codos, estar hasta las narices…) y `pl-es-b2-unit-8-idioms` (order 1080, published; Marek;
    robić w konia, strzelić gafę, nie mieć zielonego pojęcia, kupić kota w worku, dwie lewe ręce, bułka z masłem,
    trzymać kciuki), 36 / 36, scripts `b2-unit-8a.mjs` y `pl-es-b2-unit-8a.mjs`. Los refranes quedan para la 8B.
    Fotos pendientes: `b2-u8-lunch.png` (es) y `b2-u8-lunch-pl.png` (pl), prompts en `b2-unit-8a.mjs`.
  - Unidad 8B en los dos: `es-b2-unit-8-proverbs` (order 85, draft; a Ola le cancelan el viaje a Madrid y Amparo la
    consuela con refranes) y `pl-es-b2-unit-8-proverbs` (order 1085, published; Kasia y Lucía, viaje a Cracovia), 36 / 36,
    scripts `b2-unit-8b.mjs` y `pl-es-b2-unit-8b.mjs`. Fotos pendientes: `b2-u8-patio.png` (es) y
    `b2-u8-patio-pl.png` (pl), prompts en `b2-unit-8b.mjs`.
  - Unidad 9A en los dos: `es-b2-unit-9-relatives` (order 90, draft; Marta traduce un artículo sobre el sueño; en el que,
    con quien, sin la cual, cuyo, lo que / lo cual) y `pl-es-b2-unit-9-relatives` (order 1090, published; participios
    -ący / -ny / -ty, który con preposición, którego como «cuyo», czyj), 36 / 36, scripts `b2-unit-9a.mjs` y
    `pl-es-b2-unit-9a.mjs`. El estudio es inventado. Fotos pendientes: `b2-u9-lab.png` (es) y `b2-u9-lab-pl.png` (pl),
    prompts en `b2-unit-9a.mjs`.
  - Unidad 9B en los dos: `es-b2-unit-9-reporting` (order 95, draft; rumores de mudanza en la oficina; según, al
    parecer, se dice que, supuestamente; se impersonal / pasiva) y `pl-es-b2-unit-9-reporting` (order 1095, published;
    podobno, ponoć, rzekomo, mówi się, według + genitivo, się impersonal), 36 / 36, y repaso 7–9 (24) en los dos,
    scripts `b2-unit-9b.mjs`, `pl-es-b2-unit-9b.mjs`, `b2-review-7-9.mjs`, `pl-es-b2-review-7-9.mjs`. Fotos
    pendientes: `b2-u9-rumour.png` (es) y `b2-u9-rumour-pl.png` (pl), prompts en `b2-unit-9b.mjs`.
  - Unidad 10A en los dos: `es-b2-unit-10-negotiating` (order 100, draft; Marta negocia una traducción; quisiera, le
    agradecería que + imperfecto de subjuntivo, siempre que, firma / compromiso) y `pl-es-b2-unit-10-negotiating`
    (order 1100, published; byłbym wdzięczny, gdyby; pod warunkiem że; firma, termin, pretensje), 36 / 36, scripts
    `b2-unit-10a.mjs` y `pl-es-b2-unit-10a.mjs`. Fotos pendientes: `b2-u10-deal.png` (es) y `b2-u10-deal-pl.png` (pl),
    prompts en `b2-unit-10a.mjs`.
  - Unidad 10B en los dos: `es-b2-unit-10-complaints` (order 105, draft; Ola reclama a la compañía de internet; habrá /
    habría + participio, me habría gustado que, anuncio / reclamación) y `pl-es-b2-unit-10-complaints` (order 1105,
    published; Lucía; pewnie / chyba / musiał, participio -wszy, reklama / reklamacja, ordynarny), 36 / 36, scripts
    `b2-unit-10b.mjs` y `pl-es-b2-unit-10b.mjs`. Fotos pendientes: `b2-u10-router.png` (es) y `b2-u10-router-pl.png`
    (pl), prompts en `b2-unit-10b.mjs`.
  - Unidad 11A en los dos: `es-b2-unit-11-nuance` (order 110, draft; Ola aclara por qué no fue a la cena; no es que +
    subjuntivo, sino que, lo de, más bien) y `pl-es-b2-unit-11-nuance` (order 1110, published; nie chodzi o to, że,
    tylko, ta sprawa z), 36 / 36, scripts `b2-unit-11a.mjs` y `pl-es-b2-unit-11a.mjs`. Fotos pendientes:
    `b2-u11-terrace.png` (es) y `b2-u11-terrace-pl.png` (pl), prompts en `b2-unit-11a.mjs`.
  - Unidad 11B en los dos: `es-b2-unit-11-debate` (order 115, draft; debate sobre los medios; cuanto más… más / menos,
    conectores argumentativos) y `pl-es-b2-unit-11-debate` (order 1115, published; im… tym, dwoje / troje), 36 / 36,
    scripts `b2-unit-11b.mjs` y `pl-es-b2-unit-11b.mjs`. Fotos pendientes: `b2-u11-debate.png` (es) y
    `b2-u11-debate-pl.png` (pl), prompts en `b2-unit-11b.mjs`.
  - Unidad 12A en los dos: `es-b2-unit-12-article` (order 120, draft; artículo de opinión sobre los traductores,
    integra B2) y `pl-es-b2-unit-12-article` (order 1120, published), 36 / 36, scripts `b2-unit-12a.mjs` y
    `pl-es-b2-unit-12a.mjs`. Fotos pendientes: `b2-u12-article.png` (es) y `b2-u12-article-pl.png` (pl), prompts en
    `b2-unit-12a.mjs`.
  - Unidad 12B y repaso 10–12 en los dos: `es-b2-unit-12-exam` (order 125, draft) y `pl-es-b2-unit-12-exam` (order 1125,
    published), 38 ejercicios cada uno (formato propio, 60 puntos; la escucha son diálogos para leer en voz alta, sin
    audio), repaso de 24; scripts `b2-exam.mjs`, `pl-es-b2-exam.mjs`, `b2-review-10-12.mjs`, `pl-es-b2-review-10-12.mjs`.
  - B2 escrito entero en los dos cursos. Falta: las fotos (prompts en los scripts `b2-unit-*.mjs`, lista entregada al
    usuario) y añadir los bloques `image`.
  - 2026-12-24: las 38 fotos de B2 están integradas; no queda ninguna pendiente.
  - Aviso: no-language-branching.test.ts falla desde el commit SEO a1c6fa27 (PolishCourseLandingPage en course-landing-page.tsx
    y router.tsx).
  - El cargador de contenido (`load-content-catalog.ts`) lee los archivos en grupos de 64 desde 2026-12-02: antes iba de uno en
    uno y los tests de contenido superaban su límite de 30 s.
- Pendiente: revisar si los libros A1 deben recortarse para quedar en 170–190 páginas. Audio de los
  diálogos de la parte auditiva de los exámenes: pendiente (Piper, voz es_ES-mls_10246; para polaco falta elegir voz).
- Commits grandes (más de ~60 ficheros) fallan en el pre-commit por «línea de comandos demasiado larga»: dividirlos en dos.
- Después: unidades 8–12 en los dos cursos (en español hay que reescribir las lecciones finas),
  repasos tras las unidades 6, 9 y 12, unidad 0 y examen final.
- Diálogos de la 1A (recepción de hotel) y la 1B (primer día en la oficina) ya están en contextos
  neutros (2026-11-27).
- Las respuestas aceptadas con diacríticos polacos deben ir primero (lo exige
  `shipped-exercises.test.ts`).

### Git

- Todo subido y desplegado el 2026-11-28 (`main` = `chore/rename-to-verbysia` = `3a9db9b`). No hay commits
  locales pendientes.
- Para verlos en la web: el usuario debe decir «sube con --no-verify». Después se hace
  fast-forward de `main` y se sube `main` para que Render despliegue.

## 7. Pendientes aparcados

1. El reglamento (Regulamin) y la política de privacidad son **borradores pendientes de revisión legal** (confirmado por el
   usuario el 2026-11-29). Placeholders legales `[DO UZUPEŁNIENIA]` en `apps/web/src/i18n/legal` (vendedor, NIP,
   dirección, IVA). También hay que revisar legalmente el §7.3 sobre el desistimiento de Premium.
2. Registro de privacidad: hay que añadir las tablas de comercio y memoria a
   `USER_DATA_REGISTER` y comprobar que el borrado y la exportación de cuenta las cubren.
3. Unos 370 tests web obsoletos esperan la interfaz en inglés, además de los tests antiguos de rol
   ADMIN.
4. Hallazgos de auditoría solo de desarrollo (vite, vitest, jsdom, eslint, drizzle-kit,
   hyperframes). La auditoría de producción está limpia.
5. Integración con la Print API de Lulu: necesita una cuenta sandbox y decidir dónde se alojan los
   PDF privados. También hay que validar los PDF en el comprobador de Lulu.
6. Adaptar el curso antiguo pl-en a PUENTE.
7. Decidir si el curso pl-es será de pago.
8. Niveles A2–C2: 12 unidades cada uno y 2 libros por nivel (12 libros en total).

9. **Google Search Console:** el sitio está verificado (`apps/web/public/googlea53f7c6145a78fde.html`) y el
   sitemap es https://www.verbysia.com/sitemap.xml. La inspección de URL dijo «Bloqueada por robots.txt» el
   2026-11-27, pero el robots.txt servido permite `/` y Googlebot recibe 200. Sospecha: copia antigua de
   robots.txt en Google o Cloudflare (que está delante de Render) desafiando a Googlebot. El usuario debe
   pedir un nuevo rastreo de robots.txt en Search Console y revisar Seguridad → Bots en Cloudflare.

## 8. Situación fiscal y de negocio (orientativa, no es asesoría)

- El usuario no tiene empresa y quiere resultados antes de darse de alta como autónomo.
- Se le explicó que los ingresos siempre se declaran.
- Si es residente fiscal en Polonia, encaja la _działalność nierejestrowana_: límite de
  10 813,50 zł por trimestre en 2026, declaración en el PIT-36.
- En España no existe una figura equivalente.
- Se le recomendó consultar a un asesor.
- Stripe se abrirá con una cuenta polaca.

## 9. Memoria persistente

Claude Code guarda notas en `C:\Users\usuario\.claude\projects\c--Users-usuario-TFM-BIC\memory\`
(índice en `MEMORY.md`). Una sesión nueva sobre esta misma carpeta del repo las carga sola. Este
documento resume lo esencial por si la nueva sesión no las ve.

## 10. Para empezar en la nueva sesión

Pega esto como primer mensaje:

> Lee `docs/product/verbysia/CONTEXTO-CONTINUIDAD.md` y la memoria del proyecto. Seguimos alternando
> lecciones (una de español para polacos y otra de polaco para hispanohablantes, los dos cursos con libros
> para Lulu): toca la 10A de español (reescribir `es-unit-10-getting-around`) y después la 10A de polaco.
> Commits locales; no subas hasta que te diga «sube con --no-verify».
