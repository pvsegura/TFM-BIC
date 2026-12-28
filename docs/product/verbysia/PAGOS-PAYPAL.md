# Pagos con PayPal

PayPal funciona junto a Stripe o por su cuenta. Si están los dos, el alumno elige «Pagar con tarjeta» o «Pagar con
PayPal» después de aceptar las condiciones. Si solo está PayPal, solo ve ese botón.

Se usa la **misma cuenta de PayPal Business que lollypop**, con una **app aparte** llamada «Verbysia». Así cada web
tiene sus claves y su webhook, y se puede cambiar una sin afectar a la otra. El dinero llega al mismo saldo.

## 1. Preparar la base de datos

La migración `0004_paypal_plans` añade una columna para guardar los planes de PayPal. Aplícala **antes** de publicar
esta versión, con la URL de Neon del usuario `tfm_migrator`:

```powershell
pnpm.cmd db:migrate
```

## 2. Crear la app en PayPal (primero en pruebas)

1. Entra en <https://developer.paypal.com> con la cuenta de lollypop y abre **Apps & Credentials**.
2. Elige **Sandbox** y pulsa **Create App**. Nombre: `Verbysia`. Tipo: **Merchant**.
3. Copia el **Client ID** y el **Secret**. No los pegues en el chat ni en el repositorio.
4. En la misma app, baja a **Webhooks** y pulsa **Add Webhook**:
   - URL: `https://www.verbysia.com/webhooks/paypal`
   - Eventos:
     - `Checkout order approved`
     - `Payment capture completed`, `Payment capture refunded` y `Payment capture reversed`
     - `Payment sale completed`
     - `Billing subscription cancelled`, `expired`, `suspended` y `payment failed`
5. Guarda y copia el **Webhook ID** que aparece en la lista.

## 3. Poner los datos en Render

En el servicio de Verbysia, **Environment**, añade las cuatro variables. Hacen falta todas: si falta una, el servidor
no arranca y dice cuál.

| Variable               | Valor                                               |
| ---------------------- | --------------------------------------------------- |
| `PAYPAL_ENV`           | `sandbox` para probar, `live` para cobrar de verdad |
| `PAYPAL_CLIENT_ID`     | Client ID de la app                                 |
| `PAYPAL_CLIENT_SECRET` | Secret de la app                                    |
| `PAYPAL_WEBHOOK_ID`    | Webhook ID                                          |

Mientras `PAYPAL_ENV` sea `sandbox`, los visitantes verán el botón de PayPal pero no podrán pagar con una cuenta real.

## 4. Crear los planes de suscripción

En el panel de administración, pestaña de productos, pulsa **«Crear precios en los proveedores»**. Crea en PayPal un
plan por cada suscripción activa. Los pagos únicos no lo necesitan: se pueden vender en cuanto PayPal está configurado.

Al cambiar el precio de un producto, sus precios anteriores se descartan y hay que volver a pulsar ese botón. Quien ya
estaba suscrito sigue pagando el precio con el que se suscribió.

## 5. Probar

PayPal crea una cuenta de comprador ficticia en **Testing Tools → Sandbox Accounts** (la de tipo _Personal_). Con ella:

1. Compra un curso: el acceso debe activarse en unos segundos.
2. Contrata una suscripción y comprueba que aparece en el panel.
3. Cancélala desde el perfil → «Pagos con PayPal»: el acceso debe seguir hasta el final del periodo pagado.
4. Devuelve el pago del curso desde la cuenta _Business_ de pruebas: el acceso debe desaparecer.

Si el acceso no se activa, mira en la app de PayPal **Webhooks → Events**: ahí se ve qué envió y qué respondió Verbysia.

## 6. Cobrar de verdad

Antes: datos del vendedor completos y condiciones revisadas (siguen en borrador).

0. Si Stripe sigue en pruebas, borra en Render `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET`: con una tarjeta de prueba
   cualquiera obtendría un curso gratis.
1. Repite el paso 2 en **Live**. Las claves y el webhook son distintos de los de pruebas.
2. En el panel, vacía el campo «ID del plan de PayPal» de cada suscripción y guarda: los de pruebas no valen en real.
3. Cambia las cuatro variables en Render, con `PAYPAL_ENV=live`.
4. Pulsa otra vez «Crear precios en los proveedores».
5. Haz una compra pequeña y devuélvela.

**Złotys.** El curso de español se cobra en PLN y el de polaco en EUR. Si la cuenta no tiene saldo en PLN, PayPal
puede dejar los pagos «pendientes» hasta que los aceptes a mano, y sin pago completado no hay acceso. Añade PLN como
moneda de la cuenta, o elige en las preferencias de cobro aceptar y convertir otras monedas de forma automática.

## Cómo funciona por dentro

- El acceso lo concede solo el aviso de PayPal, verificado con PayPal; volver a la página de éxito no concede nada.
- Un pago único se cobra cuando el comprador vuelve. Si cierra la ventana, lo cobra el servidor al recibir la aprobación.
- Cada cobro de una suscripción amplía el acceso un periodo, más 3 días de margen para la renovación.
- Los avisos de otras webs de la misma cuenta se ignoran: solo cuentan los pagos marcados como `verbysia`.
- Una devolución parcial no quita el acceso; una total, o una reclamación que PayPal da al comprador, sí.
- Borrar la cuenta de Verbysia cancela antes la suscripción en PayPal o Stripe. Si el proveedor no responde, la cuenta no se borra y se pide al alumno que lo intente otra vez.
- No retires las claves de un proveedor mientras tenga suscripciones activas: esos alumnos no podrían borrar su cuenta.
- Código: `packages/data/src/commerce/paypal-payment-provider.ts`.
