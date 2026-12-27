/**
 * The terms of sale in Spanish, for the Polish course for Spanish speakers — an informational
 * translation of `TERMS_OF_SALE_PL` (terms-of-sale.ts), which is the binding version. Same version id:
 * a new wording of the Polish text gets a new id here too. DRAFT pending legal review; the seller's
 * identity stays an explicit placeholder rather than being invented.
 */
import type { LegalDocument } from "../../legal/legal-document.js";

const SELLER_ES = "[DATOS DEL VENDEDOR PENDIENTES: nombre o empresa, dirección, NIF]";
const CONTACT_ES = "[EMAIL DE CONTACTO PENDIENTE]";

export const TERMS_OF_SALE_ES: LegalDocument = {
  version: "regulamin-v4",
  date: "2026-12-27",
  status: "draft-pending-legal-review",
  title: "Condiciones de venta de Verbysia",
  reviewNote:
    "Es un borrador pendiente de revisión legal y una traducción informativa: la versión polaca es la vinculante. Los datos del vendedor y algunas cláusulas se completarán antes de activar los pagos reales.",
  sections: [
    {
      id: "general",
      heading: "1. Disposiciones generales",
      paragraphs: [
        `El sitio web www.verbysia.com (el «Servicio») lo gestiona ${SELLER_ES} (el «Vendedor»). Contacto: ${CONTACT_ES} o el formulario de la página de contacto.`,
        "Estas condiciones regulan el uso del Servicio, la celebración de contratos de contenidos y servicios digitales y las reclamaciones. Están disponibles de forma gratuita antes de cualquier contrato, en un formato que puedes guardar e imprimir.",
      ],
    },
    {
      id: "services",
      heading: "2. Qué ofrecemos",
      paragraphs: [
        "Verbysia es una plataforma para aprender idiomas por tu cuenta, con dos cursos: español para hablantes de polaco (explicaciones en polaco) y polaco para hispanohablantes (explicaciones en español). No hay clases en directo y no se garantiza alcanzar un nivel ni una fluidez determinados: los resultados dependen del estudio regular.",
        "Cada licencia es para un curso: una compra en un curso, incluida la suscripción Premium, no da acceso al otro. Con una misma cuenta puedes seguir los dos cursos.",
      ],
      items: [
        "Gratis: la cuenta y, en cada curso, el material marcado como gratuito (entre otros, el reto de 7 días y las primeras lecciones del A1); en el curso de español, además, la prueba de comprensión auditiva, una lección de muestra y un extracto del libro.",
        "Un nivel (A1–C2) de un curso: pago único que da acceso a todas las unidades de ese nivel durante el periodo indicado junto al producto (por defecto, sin fecha de fin mientras el Servicio funcione).",
        "Premium de un curso: suscripción mensual o anual con acceso a todos los niveles disponibles de ese curso.",
        "Libros impresos de un nivel: libro de texto y cuaderno de ejercicios, impresos por encargo y enviados a una dirección en Polonia o España. No dan acceso al curso online.",
        "Pack de un nivel: los mismos libros impresos, su versión en PDF y el curso online de ese nivel.",
        "Los precios del curso de español se indican en złotys polacos y los del curso de polaco en euros; son precios finales, y los de los libros y packs incluyen el envío. [SITUACIÓN DEL IVA PENDIENTE]",
      ],
    },
    {
      id: "requirements",
      heading: "3. Requisitos técnicos y normas de uso",
      paragraphs: [
        "Necesitas un dispositivo con conexión a internet, un navegador actualizado con JavaScript y cookies activados y una dirección de email activa.",
        "No puedes publicar contenido ilícito, compartir tu cuenta con otras personas ni copiar o distribuir el material del Servicio.",
      ],
    },
    {
      id: "account",
      heading: "4. Cuenta",
      paragraphs: [
        "La cuenta es gratuita y requiere una dirección de email y una contraseña. El contrato de la cuenta no tiene fecha de fin.",
        "Puedes borrar tu cuenta en cualquier momento desde tu perfil. Borrarla pone fin al acceso de todas las licencias de la cuenta, de los dos cursos, y cancela la suscripción activa, así que no habrá más cobros.",
      ],
    },
    {
      id: "orders",
      heading: "5. Pedidos y pago",
      paragraphs: [
        "Para comprar, inicia sesión, elige un producto en la página de precios o en la de libros del curso, acepta estas condiciones y, si la compra incluye contenido digital, haz la declaración del apartado 7(2); después paga en la página del proveedor de pagos.",
        "Los pagos los gestionan Stripe Payments Europe Ltd. y PayPal (Europe) S.à r.l. et Cie, S.C.A. Los métodos de pago disponibles se muestran antes de pagar. El Vendedor nunca guarda los datos de tu tarjeta.",
        "El contrato se celebra cuando el proveedor confirma el pago. El acceso se concede automáticamente, normalmente en unos segundos. Te enviamos por email una confirmación, con las declaraciones que hiciste, a la dirección de tu cuenta.",
        "Lulu Press, Inc. imprime y envía los libros por encargo nuestro. La impresión y la entrega suelen tardar de 2 a 4 semanas; los entregamos como máximo en los 30 días siguientes a la celebración del contrato. El estado del pedido y el número de seguimiento se ven en tu Perfil. Si la dirección que diste es incorrecta, escríbenos cuanto antes: una vez empezada la impresión ya no se puede cambiar.",
      ],
    },
    {
      id: "subscriptions",
      heading: "6. Suscripción Premium",
      paragraphs: [
        "La suscripción se renueva automáticamente por el periodo siguiente (mes o año) y se cobra al principio de cada periodo.",
        "Puedes cancelarla en cualquier momento en el portal de facturación (Perfil → Pagos y suscripción). La cancelación surte efecto al final del periodo pagado; hasta entonces el acceso sigue activo.",
        "Si una renovación falla, te avisamos por email; el acceso sigue activo 3 días para que puedas actualizar el método de pago.",
      ],
    },
    {
      id: "withdrawal",
      heading: "7. Derecho de desistimiento",
      paragraphs: [
        "1. Un consumidor puede desistir de un contrato a distancia en un plazo de 14 días desde su celebración, sin indicar el motivo, enviando una declaración (por ejemplo, con el formulario de abajo) al email del Vendedor antes de que termine el plazo.",
        "2. En los contenidos digitales que no se suministran en un soporte material, el derecho de desistimiento no se aplica cuando el Vendedor ha empezado la ejecución con el consentimiento previo y expreso del consumidor, después de informarle de que perdería el derecho de desistimiento y de que él lo aceptara, y el Vendedor le ha enviado una confirmación. Das este consentimiento marcando la casilla antes de ir al pago; la confirmación llega por email.",
        "3. El desistimiento de la suscripción Premium como servicio digital, incluida una posible liquidación proporcional, está pendiente de revisión legal. [PENDIENTE DE REVISIÓN]",
        "4. Tras un desistimiento válido te devolvemos el pago sin demora y, como máximo, en 14 días, por el mismo medio de pago, y termina el acceso al material de pago.",
        "5. Un consumidor puede devolver los libros impresos, sin indicar el motivo, en los 14 días siguientes a recibirlos; si los libros de un pedido llegan por separado, desde que recibe el último. Tras enviar la declaración, debe devolverlos en 14 días a: [DIRECCIÓN DE DEVOLUCIONES PENDIENTE]. El consumidor paga el envío de devolución. Devolvemos el precio, incluido el coste de la entrega ordinaria más barata; podemos esperar a recibir los libros o la prueba de que se han enviado.",
        "6. En un pack, el consentimiento del punto 2 afecta solo al contenido digital; la parte impresa se puede devolver según el punto 5. La forma de calcular el precio de la parte devuelta está pendiente de revisión legal. [PENDIENTE DE REVISIÓN]",
      ],
    },
    {
      id: "complaints",
      heading: "8. Reclamaciones",
      paragraphs: [
        `El Vendedor responde de que el contenido digital y los libros sean conformes con el contrato. Si algo no funciona, no coincide con su descripción, o un libro llega dañado o defectuoso o no llega, escribe a ${CONTACT_ES} describiendo el problema e indicando el email de tu cuenta.`,
        "Respondemos a las reclamaciones en un plazo de 14 días. Si el contenido no es conforme, el consumidor puede pedir que se ponga en conformidad y, cuando la ley lo prevea, una reducción del precio o la resolución del contrato. Un libro defectuoso o dañado lo sustituimos a nuestro cargo.",
      ],
    },
    {
      id: "licence",
      heading: "9. Derechos de autor y licencia",
      paragraphs: [
        "Todo el material está protegido por derechos de autor. Una licencia permite únicamente el estudio personal y no comercial en tu propia cuenta. No puede copiarse, revenderse ni compartirse con otras personas.",
      ],
    },
    {
      id: "disputes",
      heading: "10. Resolución extrajudicial de conflictos",
      paragraphs: [
        "Los consumidores pueden acudir gratuitamente a los organismos de consumo de su país de residencia (en España, por ejemplo, las oficinas municipales de información al consumidor y las juntas arbitrales de consumo). Los consumidores en Polonia disponen de los defensores municipales o comarcales del consumidor y de las delegaciones regionales de la Inspección de Comercio (prawakonsumenta.uokik.gov.pl).",
      ],
    },
    {
      id: "privacy",
      heading: "11. Datos personales",
      paragraphs: [
        "El tratamiento de los datos personales se describe en la política de privacidad, enlazada en el pie de página.",
      ],
    },
    {
      id: "final",
      heading: "12. Disposiciones finales",
      paragraphs: [
        "Anunciamos los cambios de estas condiciones con al menos 14 días de antelación. Los cambios no afectan a los contratos ya celebrados en perjuicio del consumidor, salvo que este lo acepte.",
        "Estas condiciones se rigen por la ley polaca. No limitan los derechos que la ley imperativa reconoce al consumidor, incluida la del país en el que tiene su residencia habitual.",
      ],
    },
    {
      id: "withdrawal-form",
      heading: "Anexo: modelo de formulario de desistimiento",
      paragraphs: [
        "(solo debes cumplimentar y enviar este formulario si deseas desistir del contrato)",
        `A la atención de: ${SELLER_ES}, ${CONTACT_ES}`,
        "Por la presente le comunico/comunicamos(*) que desisto/desistimos(*) de mi/nuestro(*) contrato de venta de los siguientes bienes / de suministro del siguiente contenido digital / servicio digital(*): …",
        "Fecha del contrato / de recepción(*): … · Nombre del consumidor o consumidores: … · Email de la cuenta: … · Fecha: …",
        "(*) Táchese lo que no proceda.",
      ],
    },
  ],
};
