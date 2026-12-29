import type { LegalDocument } from "../../legal/legal-document.js";

/**
 * The privacy notice in Spanish, for the Polish course for Spanish speakers — the same facts as
 * `legal/privacy-notice.ts` (same version id, same sections). DRAFT pending legal review.
 */
export const PRIVACY_NOTICE_ES: LegalDocument = {
  version: "privacy-policy-v7",
  date: "2026-12-29",
  status: "draft-pending-legal-review",
  title: "Política de privacidad",
  reviewNote:
    "Esta política es un borrador pendiente de revisión legal. Describe lo que la aplicación hace hoy, pero todavía no la ha revisado un profesional del derecho y parte de la información que sigue está pendiente de esa revisión. La versión polaca es la de referencia.",
  sections: [
    {
      id: "who",
      heading: "Quién es el responsable",
      paragraphs: [
        "La identidad y los datos de contacto de la organización responsable de tus datos (el responsable del tratamiento) están pendientes de revisión legal y se añadirán a esta política antes de activar los pagos reales. [PENDIENTE]",
      ],
    },
    {
      id: "what",
      heading: "Qué datos guardamos",
      paragraphs: [
        "La aplicación guarda solo lo que necesita para gestionar tu cuenta y tu aprendizaje:",
      ],
      items: [
        "Cuenta: tu dirección de email, tu contraseña (solo como un resumen criptográfico de un solo sentido que no se puede descifrar), tu rol (estudiante, profesor o administrador), si tu email está verificado y cuándo se creó y se modificó la cuenta por última vez.",
        "Perfil, si lo completas: nombre, apellidos, apodo y el avatar elegido; y, guardado automáticamente, el último curso que has seguido.",
        "Actividad de aprendizaje: las lecciones empezadas o terminadas, cada respuesta que envías en los ejercicios y si era correcta, tus puntos y logros, el vocabulario guardado y su estado, tu progreso en fonética y tus solicitudes de generación de vídeos.",
        "Compras: el producto comprado, el importe, la moneda y la fecha, las referencias del proveedor de pagos para el pago, el cliente y la suscripción, el estado y la fecha de renovación de tu suscripción y el acceso (licencias) que te dan, cada una para un curso. Los datos de tu tarjeta nunca nos llegan: los gestiona el proveedor de pagos.",
        "Libros impresos: si los pides, el nombre del destinatario, la dirección de entrega y el teléfono, y el estado y el número de seguimiento del pedido. Un pedido que no se paga se borra al cabo de una semana, aproximadamente, cuando se hace el siguiente pedido en la web.",
        "Desistimiento: si usas el formulario para desistir de un contrato, tu nombre, tu email y el pedido que indicas nos llegan por email, y tú recibes una copia. No se guardan en la base de datos de la aplicación.",
        "Entrenador de memoria: las palabras que repasas, lo bien que las recordaste y cuándo toca el siguiente repaso.",
        "Preferencias de email: si te suscribiste al boletín, qué versión del texto de consentimiento aceptaste y cuándo te suscribiste, confirmaste o te diste de baja.",
        "Seguridad: tus sesiones y los enlaces de un solo uso para verificar el email y restablecer la contraseña, guardados solo como resúmenes criptográficos.",
        "Vínculos con un profesor: si un operador vinculó tu cuenta a un profesor, ese vínculo y cuándo se creó.",
        "Registros del servidor: el método, la ruta (sin parámetros) y la dirección IP de cada petición, y algunos eventos con el identificador interno de tu cuenta; nunca tu contraseña, tu sesión, tus respuestas ni los datos exportados.",
      ],
    },
    {
      id: "browser",
      heading: "Qué se guarda en tu navegador",
      paragraphs: [
        "Una cookie de sesión que mantiene tu sesión iniciada (caduca a los 7 días o al cerrar sesión) y, en el almacenamiento local, tu elección de modo claro u oscuro, el curso que sigues (que decide el idioma de la interfaz) y, solo si pruebas la demo gratuita sin cuenta, tu progreso en la demo, que se queda en tu dispositivo. La aplicación no usa herramientas de analítica, publicidad ni seguimiento y no carga scripts de terceros. Por eso no mostramos un aviso de consentimiento de cookies.",
      ],
    },
    {
      id: "why",
      heading: "Para qué se usan",
      paragraphs: ["Tu información se usa para:"],
      items: [
        "crear tu cuenta, iniciar sesión y mantenerla segura;",
        "ofrecer lecciones y ejercicios y mostrar tu progreso, puntos y logros;",
        "enviar los emails imprescindibles de la cuenta, como la verificación del email y el restablecimiento de la contraseña, las confirmaciones de compra y los avisos de pago;",
        "cobrar los pagos, conceder el acceso que has pagado y conservar los registros de ventas que exige la ley;",
        "enviar el boletín, solo si te suscribiste y lo confirmaste por email;",
        "permitir que un profesor vinculado a tu cuenta siga tu progreso.",
      ],
    },
    {
      id: "legal-basis",
      heading: "Base jurídica",
      paragraphs: [
        "La base jurídica de cada uno de estos usos está pendiente de revisión legal. El boletín solo se envía con tu consentimiento expreso, que puedes retirar en cualquier momento.",
      ],
    },
    {
      id: "who-sees",
      heading: "Quién puede verlos",
      paragraphs: [
        "Tú. Un profesor vinculado a tu cuenta puede ver tu nombre y apellidos, tu apodo y tu avatar, tu progreso en lecciones, ejercicios y puntos, tu actividad reciente y tus logros; nunca tu email, tus respuestas, tu vocabulario o tu progreso en fonética, tus preferencias de email ni los ajustes de tu cuenta. Los operadores con acceso a la base de datos pueden ver los datos guardados.",
      ],
    },
    {
      id: "services",
      heading: "Servicios externos",
      items: [
        "Pagos: PayPal (Europe) S.à r.l. et Cie, S.C.A. (PayPal) procesa los pagos. Cuando compras, recibe de nosotros el identificador de tu cuenta y el producto, y tú pagas en su página; en las suscripciones guardamos el identificador que PayPal da a tu cuenta de PayPal.",
        "Libros impresos: los imprime y envía Lulu Press, Inc. (Estados Unidos). Recibe el nombre del destinatario, la dirección de entrega y el teléfono, y los pasa al transportista; no recibe el email de tu cuenta. Los PDF de los libros se sirven desde el almacenamiento de Cloudflare, que recibe tu dirección IP cuando descargas uno. [Garantías de las transferencias pendientes de revisión legal.]",
        "Email: cuando se activa un proveedor de email (Resend), recibe tu dirección de email y el contenido de los emails que te enviamos.",
        "Audio de pronunciación: si el operador lo activa, el texto de una palabra o de un ejemplo de vocabulario se envía a la API Gemini de Google para generar el audio. No se envía nada sobre ti: ni tu nombre, ni tu email, ni el identificador de tu cuenta. Está desactivado por defecto.",
        "Asistente de IA: si el operador lo activa, los mensajes que escribes al asistente y un breve resumen de tu progreso (sin nombre, email ni identificador de cuenta) se envían a la API Gemini de Google para generar la respuesta. La aplicación no guarda la conversación.",
        "Vídeos: los vídeos se generan en el propio servidor de la aplicación; no se envía nada sobre ti a ningún sitio.",
        "Alojamiento y base de datos: la aplicación funciona en Render y su base de datos en Neon (PostgreSQL). [Ubicación de los datos y garantías de las transferencias pendientes de revisión legal.]",
      ],
      paragraphs: [],
    },
    {
      id: "retention",
      heading: "Cuánto tiempo se conservan",
      paragraphs: [
        "Tus datos se conservan hasta que borras tu cuenta; al borrarla se eliminan los datos de tu cuenta de la base de datos de la aplicación. Los registros de ventas pueden tener que conservarse durante los plazos que exige la normativa fiscal y contable, y el proveedor de pagos guarda sus propios registros. Los registros del servidor no se eliminan al borrar la cuenta; su conservación depende del proveedor de alojamiento. Los demás plazos están pendientes de revisión legal.",
      ],
    },
    {
      id: "controls",
      heading: "Lo que puedes hacer tú",
      linkToProfile: true,
      paragraphs: ["En cualquier momento y sin contactar con nadie puedes:"],
      items: [
        "corregir o borrar tu nombre, apellidos, apodo y avatar;",
        "descargar una copia de tus datos en un archivo JSON legible por máquina;",
        "darte de baja del boletín, manteniendo tu cuenta y los emails imprescindibles;",
        "borrar tu cuenta y sus datos de forma definitiva (se pide tu contraseña).",
      ],
    },
    {
      id: "rights",
      heading: "Tus derechos",
      paragraphs: [
        "La normativa de protección de datos puede darte derechos sobre tus datos personales, como el acceso, la rectificación, la supresión, la limitación del tratamiento, la portabilidad, la oposición y la retirada del consentimiento. Las opciones anteriores te permiten ejercer varios de ellos tú mismo. Cambiar la dirección de email todavía no es posible. Para cualquier otra solicitud, los datos de contacto del responsable están pendientes (consulta «Quién es el responsable»).",
      ],
    },
    {
      id: "changes",
      heading: "Cambios en esta política",
      paragraphs: [
        "Cada versión de esta política tiene su propio identificador y las versiones anteriores siguen siendo identificables. Esta es la versión privacy-policy-v7.",
      ],
    },
  ],
};
