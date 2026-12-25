# Estudio de UX/UI de Verbysia (2026-12-25)

Revisión hecha leyendo las páginas públicas y de estudio de los dos cursos, con sus textos y su código.
Es un análisis experto: **no incluye pruebas con usuarios ni datos de uso**, que son el siguiente paso.

## 1. Las preguntas de quien llega

La portada sigue ahora ese orden: ¿qué es? → déjame probar → ¿por qué para mí? → ¿qué incluye? →
¿cómo funciona? → ¿qué voy a aprender? → ¿cuánto cuesta? → ¿qué puedo leer gratis?

## 2. Problemas y qué se ha hecho

| Problema                                                                                | Efecto                                            | Cambio                                                                      |
| --------------------------------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------- |
| La portada no tenía ninguna foto y el lado derecho quedaba vacío si no cargaban precios | Primera impresión fría y rota                     | Foto propia ligera en la cabecera; los precios bajan a su sección           |
| 14 bloques, con el reto y los cursos repetidos                                          | Página larga; la prueba interactiva quedaba abajo | 9 bloques; la prueba va justo después de la cabecera                        |
| La portada del español mostraba también los productos en euros del curso de polaco      | Precios contradictorios                           | Cada curso enseña solo los suyos                                            |
| La página del polaco no tenía prueba, reto, método, temario ni precios                  | Un curso parecía inferior al otro                 | Las dos páginas cuentan lo mismo                                            |
| Menú de 8 enlaces iguales; «Empieza gratis» no destacaba                                | No se veía la acción principal ni dónde estás     | Botón naranja, página actual marcada, menú de 7 y 5 enlaces con guía y blog |
| «Reto de 7 días» en el panel del curso de polaco llevaba al reto de español             | El alumno acababa en el otro curso                | Cada curso enlaza al suyo                                                   |
| «Wymowa» en el menú abría una sección sin contenido                                     | Callejón sin salida                               | Fuera del menú hasta que tenga contenido                                    |
| Textos que solo hablaban del A1 con el A2 ya disponible                                 | Información vieja                                 | Textos, preguntas frecuentes y metadatos al día                             |

## 3. Reglas de coherencia

1. Un solo botón naranja por bloque: la acción principal. Lo demás, con borde.
2. Lo que se ofrece en un curso se ofrece, con sus textos, en el otro.
3. Ningún enlace del menú lleva a una sección vacía.
4. Las fotos públicas salen de `apps/web/public/img` (WebP, unos 70 KB), nunca los PNG originales.
5. Nada de promesas de fluidez, plazos, descuentos ni opiniones inventadas.

## 4. Siguiente, por orden de valor

1. **Fotos de las lecciones en WebP**: hoy son PNG de 1,5–2 MB y pesan mucho con datos móviles.
2. **Prueba con 5 personas por mercado**: encontrar el precio, empezar el reto y terminar una lección.
3. **Medir el embudo** visita → registro → primera lección, sin cookies de terceros.
4. **Filtro por nivel** en gramática y vocabulario, ahora que hay 75 temas y 1.398 palabras.
