# Libros impresos: Lulu, PDF y puesta en venta

El alumno paga en verbysia.com con PayPal. Cuando el pago se confirma, el servidor envía el pedido a
**Lulu**, que imprime el libro de texto y el cuaderno y los manda a su dirección. En el panel no hay que hacer nada
salvo que un pedido falle.

| Producto           | Qué incluye                                                      | Precio inicial (borrador) |
| ------------------ | ---------------------------------------------------------------- | ------------------------- |
| Libros de un nivel | Libro de texto y cuaderno impresos, con envío a Polonia o España | 169 PLN / 39,90 €         |
| Pack de un nivel   | Los mismos libros, sus PDF y el curso online de ese nivel        | 209 PLN / 49 €            |

El curso online de un nivel (55 PLN / 12,90 €) también incluye los PDF de sus dos libros. Premium no los incluye.

Hay 24 productos (6 niveles, 2 cursos), todos en **borrador**: nadie los ve hasta que los actives.

**Coste orientativo.** Presupuesto de la API de Lulu del 27-12-2026 para los dos libros (202 + 200 páginas): unos 16 €
de impresión y unos 10 € de envío normal a Polonia o España, más impuestos. Compruébalo antes de fijar los precios;
descuenta también la comisión de PayPal.

## Qué falta antes de vender

- **Condiciones de venta**: identidad y dirección del vendedor. La
  normativa europea pide esos datos al vender a distancia
  ([Your Europe](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/ecommerce-distance-selling/index_en.htm)).
  El texto es un borrador pendiente de revisión legal.
- **ISBN**: los libros salen sin él (decisión del 28-12-2026). Si es obligatorio en tu caso está pendiente de confirmar.

Los libros indican «Edita: Verbysia» y, en una línea pequeña al final, que las ilustraciones se crearon con Gemini.

## Paso 1. Cuenta de Lulu

1. Para probar sin gastar, crea una cuenta en `developers.sandbox.lulu.com`. Es distinta de la real, que está en
   `developers.lulu.com`.
2. En **Profile → Payments & Billing Data**, pulsa **Add Payment Method**. Con una tarjeta guardada, Lulu cobra cada pedido
   solo; sin ella, cada pedido espera a que lo pagues a mano y no se imprime. En el sandbox usa la
   [tarjeta de prueba de Lulu](https://help.api.lulu.com/en/support/solutions/articles/64000306383-do-you-have-a-sandbox-environment-),
   nunca una real.
3. Genera la «client key» y el «client secret» en
   [API keys del sandbox](https://developers.sandbox.lulu.com/user-profile/api-keys) (la cuenta real tiene
   [su propia página](https://developers.lulu.com/user-profile/api-keys)).

## Paso 2. Almacén de los PDF (Cloudflare R2)

1. Crea una cuenta en Cloudflare y activa R2. La capa gratuita (10 GB) sobra: los libros ocupan menos de 1 GB.
2. Crea un bucket llamado `verbysia-books`, con jurisdicción **EU** (no se puede cambiar después). Déjalo privado.
3. En R2 → **Overview → Account Details → API Tokens → Manage**, crea dos claves limitadas a ese bucket:
   - **Object Read only**, para el servidor (Render).
   - **Object Read & Write**, para subir los libros desde tu ordenador.

Cloudflare muestra cada clave secreta una sola vez.

## Paso 3. Variables en Render

| Variable                          | Valor                                                     |
| --------------------------------- | --------------------------------------------------------- |
| `LULU_ENV`                        | `sandbox` para probar, `live` para vender                 |
| `LULU_CLIENT_KEY`                 | la client key                                             |
| `LULU_CLIENT_SECRET`              | el client secret                                          |
| `LULU_CONTACT_EMAIL`              | tu email: ahí escribe Lulu si un pedido tiene un problema |
| `BOOKS_STORAGE_ENDPOINT`          | `https://<ID de cuenta>.eu.r2.cloudflarestorage.com`      |
| `BOOKS_STORAGE_BUCKET`            | `verbysia-books`                                          |
| `BOOKS_STORAGE_ACCESS_KEY_ID`     | la clave de **solo lectura**                              |
| `BOOKS_STORAGE_SECRET_ACCESS_KEY` | su clave secreta                                          |

Van en grupos de cuatro: si falta una de un grupo, el servidor no arranca y dice cuál. Nunca las pegues en un chat.

## Paso 4. Subir los libros

Crea en la raíz del proyecto el archivo `.env.books.local` (git lo ignora) con las cuatro `BOOKS_STORAGE_…`, usando la
clave de **lectura y escritura**. Después:

```powershell
packages\data\node_modules\.bin\tsx.cmd infrastructure\book\upload-books.mts
```

Para probar con el sandbox antes de tener los datos legales, añade `--draft`.

## Paso 5. Probar

1. En **Administración → Pedidos de libros**, pulsa **Conectar los avisos de Lulu** (una vez por entorno).
2. En **Productos**, revisa el precio de unos libros, actívalos y pulsa **Crear precios en los proveedores**.
3. Compra con una cuenta de prueba de PayPal. El pedido debe aparecer «en la imprenta» y también en el sandbox
   de Lulu.
4. Para vender de verdad: `LULU_ENV=live`, las claves reales, y repite el punto 1. **No mezcles**: con los pagos en modo
   de prueba y Lulu en `live`, los pedidos de prueba se imprimirían y te los cobrarían. El servidor no arranca con esa mezcla.

## Si algo falla

- **La subida responde `403 (AccessDenied)`**: la clave de `.env.books.local` no puede escribir. Casi siempre las dos claves
  están cambiadas con las de Render. Añade `--check` a la orden de subida para ver dónde puede leer, sin subir nada.
- **El pedido se queda en «pagado» con un problema**: la causa sale en el panel. Corrígela y pulsa **Enviar a la
  imprenta**. No se imprime dos veces.
- **Dirección equivocada**: solo se puede cambiar antes de imprimir. Reembolsa el pedido y pide al alumno que lo repita.
- **Reembolso en PayPal**: se intenta cancelar la impresión. Si ya había empezado, el panel lo avisa.
- **Libro dañado**: reclámalo a Lulu desde tu cuenta con el número de trabajo que aparece en el pedido.

## Detalles técnicos

- Formato Lulu `0827X1169.BW.STD.PB.060UW444.MXX`: A4, blanco y negro, tapa blanda mate. Envío `MAIL`.
- Archivos: `{curso}/{nivel}/{podrecznik|zeszyt}-{interior|cover|digital}.pdf`. Lulu recibe enlaces que caducan a los
  7 días; el alumno, enlaces de 5 minutos.
- Lulu exige la provincia en España (no en Polonia): se deduce del código postal.
- Fuentes: [API de Lulu](https://api.lulu.com/docs/),
  [direcciones firmadas de R2](https://developers.cloudflare.com/r2/api/s3/presigned-urls/),
  [claves de R2](https://developers.cloudflare.com/r2/api/tokens/).
