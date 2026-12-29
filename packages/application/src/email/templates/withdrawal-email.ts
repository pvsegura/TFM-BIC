/** A consumer's statement that they withdraw from a contract, as the form sent it. */
export interface WithdrawalStatement {
  readonly language: "pl" | "es";
  readonly name: string;
  readonly email: string;
  readonly order: string;
  readonly receivedAt: Date;
}

interface WithdrawalCopy {
  readonly locale: string;
  readonly subject: string;
  readonly intro: string;
  readonly statement: string;
  readonly labels: { name: string; email: string; order: string; receivedAt: string };
  readonly next: string;
  readonly footer: string;
}

/** The consumer's acknowledgement, in the language of the page they used. It confirms receipt only. */
export const WITHDRAWAL_RECEIPT: Record<WithdrawalStatement["language"], WithdrawalCopy> = {
  pl: {
    locale: "pl-PL",
    subject: "Otrzymaliśmy Twoje odstąpienie od umowy",
    intro: "Potwierdzamy, że otrzymaliśmy Twoje oświadczenie o odstąpieniu od umowy:",
    statement: "Odstępuję od umowy dotyczącej poniższego zamówienia.",
    labels: {
      name: "Imię i nazwisko",
      email: "Adres e-mail",
      order: "Zamówienie",
      receivedAt: "Data i godzina złożenia",
    },
    next: "Odpiszemy w sprawie zwrotu płatności. Jeśli chodzi o książki, podamy adres, na który należy je odesłać. Zachowaj tę wiadomość.",
    footer:
      "Wysyłamy tę wiadomość, bo ktoś podał ten adres w formularzu odstąpienia od umowy w serwisie Verbysia. Jeśli to nie Ty, zignoruj ją.",
  },
  es: {
    locale: "es-ES",
    subject: "Hemos recibido tu desistimiento",
    intro: "Confirmamos que hemos recibido tu declaración de desistimiento:",
    statement: "Desisto del contrato del pedido siguiente.",
    labels: {
      name: "Nombre y apellidos",
      email: "Email",
      order: "Pedido",
      receivedAt: "Fecha y hora de envío",
    },
    next: "Te escribiremos sobre la devolución del pago. Si se trata de libros, te daremos la dirección a la que enviarlos. Guarda este mensaje.",
    footer:
      "Enviamos este mensaje porque alguien indicó esta dirección en el formulario de desistimiento de Verbysia. Si no has sido tú, ignóralo.",
  },
};

/** The seller's copy, in the owner's language. */
export const WITHDRAWAL_NOTICE: WithdrawalCopy = {
  ...WITHDRAWAL_RECEIPT.es,
  subject: "Un cliente desiste de una compra",
  intro: "Un cliente ha enviado esta declaración desde el formulario de la web:",
  next: "Respóndele a su email. Si son libros, indícale la dirección de devolución. El reembolso se hace desde PayPal, como máximo en 14 días.",
  footer: "Aviso automático de Verbysia.",
};
