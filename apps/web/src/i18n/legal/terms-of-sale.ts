/**
 * The terms of sale ("Regulamin") — content, not code, rendered by `LegalDocumentPage`. DRAFT
 * pending legal review: it describes how the service actually works (free material, the A1
 * course, Premium subscriptions through PayPal, server-side licences) and names the seller
 * only as Verbysia: the legal identity and address are still missing (the owner's decision, 2026-12-28). Polish is the binding version.
 *
 * Goods (printed books): the 14 days run from the day the consumer receives them, the refund covers
 * the cheapest standard delivery, and the consumer pays for the return when told so beforehand —
 * Directive 2011/83/EU, arts. 9, 13 and 14 (https://eur-lex.europa.eu/eli/dir/2011/83/oj).
 *
 * Versioning: the id must match `CURRENT_TERMS_VERSION` in @verbysia/contracts, which the
 * checkout records with each payment. A new wording gets a new id; an id is never rewritten.
 */
import { SELLER_CONTACT_EMAIL } from "@verbysia/contracts";

import type { LegalDocument } from "../../legal/legal-document.js";

const SELLER = "Verbysia";
const CONTACT = SELLER_CONTACT_EMAIL;

export const TERMS_OF_SALE_PL: LegalDocument = {
  version: "regulamin-v8",
  date: "2026-12-29",
  status: "draft-pending-legal-review",
  title: "Regulamin serwisu Verbysia",
  reviewNote:
    "To jest projekt regulaminu, który czeka na weryfikację prawną. Opisuje, jak serwis faktycznie działa, ale dane sprzedawcy i część postanowień zostaną uzupełnione przed uruchomieniem płatności rzeczywistych.",
  sections: [
    {
      id: "general",
      heading: "§1. Postanowienia ogólne",
      paragraphs: [
        `Serwis internetowy www.verbysia.com (dalej: „Serwis”) prowadzi ${SELLER} (dalej: „Sprzedawca”). Kontakt: ${CONTACT}.`,
        "Regulamin określa zasady korzystania z Serwisu, zawierania umów o dostarczanie treści i usług cyfrowych oraz składania reklamacji. Regulamin jest udostępniany bezpłatnie przed zawarciem umowy w sposób umożliwiający jego zapisanie i wydrukowanie.",
      ],
      items: [
        "Konsument — osoba fizyczna zawierająca umowę niezwiązaną bezpośrednio z jej działalnością gospodarczą lub zawodową.",
        "Przedsiębiorca na prawach konsumenta — osoba fizyczna prowadząca działalność gospodarczą, dla której umowa nie ma charakteru zawodowego; przysługują jej uprawnienia konsumenta w zakresie przewidzianym przepisami.",
        "Treści cyfrowe — lekcje, ćwiczenia, nagrania, słownictwo i inne materiały dostępne w Serwisie.",
        "Konto — indywidualny profil Użytkownika w Serwisie, chroniony hasłem.",
        "Licencja — prawo dostępu do płatnych Treści cyfrowych przypisane do Konta.",
      ],
    },
    {
      id: "services",
      heading: "§2. Co oferujemy",
      paragraphs: [
        "Verbysia to platforma do samodzielnej nauki języków. Prowadzi dwa kursy: „Hiszpański dla Polaków” (wyjaśnienia po polsku) i „Polaco para hispanohablantes” — polski dla osób mówiących po hiszpańsku (wyjaśnienia po hiszpańsku). Serwis nie prowadzi lekcji na żywo i nie gwarantuje osiągnięcia określonego poziomu ani płynności — efekty zależą od regularnej nauki.",
        "Każda Licencja dotyczy jednego kursu: zakup w jednym kursie, także subskrypcja Premium, nie daje dostępu do drugiego. Na jednym Koncie można korzystać z obu kursów.",
      ],
      items: [
        "Bezpłatnie: Konto oraz w każdym kursie część materiałów oznaczonych jako bezpłatne (m.in. wyzwanie 7 dni i pierwsze lekcje A1), a w kursie hiszpańskiego także test słuchu, przykładowa lekcja i fragment książki.",
        "Kurs jednego poziomu (A1–C2) danego kursu — jednorazowa opłata, dostęp do wszystkich jednostek tego poziomu i jego książek w PDF przez czas wskazany przy produkcie (domyślnie bezterminowo, dopóki Serwis działa).",
        "Premium danego kursu — subskrypcja miesięczna lub roczna, dająca dostęp do wszystkich dostępnych poziomów tego kursu, dopóki jest aktywna. Nie obejmuje książek w PDF.",
        "Książki drukowane jednego poziomu — podręcznik i zeszyt ćwiczeń, drukowane na zamówienie i wysyłane na adres w Polsce lub w Hiszpanii. Nie dają dostępu do kursu online.",
        "Pakiet jednego poziomu — te same książki drukowane, ich wersja PDF i kurs online tego poziomu.",
        "Ceny kursu hiszpańskiego są podane w złotych polskich, a ceny kursu polskiego w euro; są to ceny końcowe: przy płatności nic nie doliczamy. Obecnie nie naliczamy VAT. Ceny książek i pakietów zawierają wysyłkę.",
      ],
    },
    {
      id: "requirements",
      heading: "§3. Wymagania techniczne i zasady korzystania",
      paragraphs: [
        "Do korzystania z Serwisu potrzebne są: urządzenie z dostępem do internetu, aktualna przeglądarka z włączoną obsługą JavaScript i plików cookie oraz aktywny adres e-mail.",
        "Zabronione jest dostarczanie treści o charakterze bezprawnym, udostępnianie Konta osobom trzecim oraz kopiowanie i rozpowszechnianie materiałów Serwisu.",
      ],
    },
    {
      id: "account",
      heading: "§4. Konto",
      paragraphs: [
        "Założenie Konta jest bezpłatne i wymaga podania adresu e-mail oraz hasła. Umowa o prowadzenie Konta jest zawierana na czas nieokreślony.",
        "Możesz usunąć Konto w każdej chwili w ustawieniach profilu. Usunięcie Konta kończy dostęp do wszystkich Licencji przypisanych do Konta i anuluje aktywną subskrypcję, więc nie będzie kolejnych opłat.",
      ],
    },
    {
      id: "orders",
      heading: "§5. Zamówienia i płatności",
      paragraphs: [
        "Aby kupić produkt, należy zalogować się, wybrać produkt w Cenniku lub na stronie Książki, zaakceptować Regulamin i — jeśli zakup obejmuje treści cyfrowe — złożyć oświadczenie z §7 ust. 2, a następnie zapłacić na stronie operatora płatności.",
        "Płatności obsługuje PayPal (Europe) S.à r.l. et Cie, S.C.A. Sprzedawca nie przechowuje danych kart płatniczych.",
        "Umowa zostaje zawarta z chwilą potwierdzenia płatności przez operatora. Dostęp jest przyznawany automatycznie, zwykle w ciągu kilku sekund. Potwierdzenie zawarcia umowy, wraz z treścią złożonych oświadczeń, wysyłamy na adres e-mail przypisany do Konta.",
        "Książki drukuje i wysyła na nasze zlecenie Lulu Press, Inc. Druk i dostawa trwają zwykle od 2 do 4 tygodni; dostarczamy je najpóźniej w ciągu 30 dni od zawarcia umowy. Status zamówienia i numer przesyłki są widoczne w Profilu. Jeśli podany adres jest błędny, napisz do nas jak najszybciej — po rozpoczęciu druku nie można go już zmienić.",
      ],
    },
    {
      id: "subscriptions",
      heading: "§6. Subskrypcja Premium",
      paragraphs: [
        "Subskrypcja odnawia się automatycznie na kolejny okres (miesiąc lub rok), a opłata jest pobierana na początku każdego okresu.",
        "Subskrypcję możesz anulować w każdej chwili w panelu płatności (Profil → Płatności i subskrypcja). Anulowanie działa na koniec opłaconego okresu — do tego czasu dostęp pozostaje aktywny.",
        "Jeśli odnowienie się nie powiedzie, powiadomimy Cię e-mailem; dostęp pozostaje aktywny przez 3 dni, aby można było zaktualizować metodę płatności.",
      ],
    },
    {
      id: "withdrawal",
      heading: "§7. Prawo odstąpienia od umowy",
      paragraphs: [
        "1. Konsument może odstąpić od umowy zawartej na odległość w terminie 14 dni od dnia jej zawarcia, bez podawania przyczyny. Wystarczy przed upływem terminu złożyć oświadczenie w formularzu „Odstąp od umowy tutaj” (link na dole każdej strony, www.verbysia.com/odstapienie; potwierdzenie wysyłamy e-mailem) albo wysłać je na adres e-mail Sprzedawcy, np. według wzoru poniżej.",
        "2. W przypadku treści cyfrowych niedostarczanych na nośniku materialnym prawo odstąpienia nie przysługuje, jeżeli Sprzedawca rozpoczął świadczenie za wyraźną i uprzednią zgodą Konsumenta, który został poinformowany przed rozpoczęciem świadczenia, że po jego spełnieniu utraci prawo odstąpienia, przyjął to do wiadomości, a Sprzedawca przekazał mu potwierdzenie. Zgodę tę składasz, zaznaczając odpowiednie pole przed przejściem do płatności; potwierdzenie otrzymujesz e-mailem.",
        "3. Zasady odstąpienia od subskrypcji Premium jako usługi cyfrowej, w tym ewentualne proporcjonalne rozliczenie, wymagają weryfikacji prawnej. [DO WERYFIKACJI]",
        "4. W razie skutecznego odstąpienia zwracamy płatność niezwłocznie, nie później niż w terminie 14 dni, tą samą metodą płatności, a dostęp do płatnych treści wygasa.",
        `5. Książki drukowane: Konsument może odstąpić od umowy w ciągu 14 dni od otrzymania ostatniej książki z zamówienia, bez podawania przyczyny, w formularzu albo pisząc na ${CONTACT}. W odpowiedzi podamy adres, na który należy je odesłać w ciągu 14 dni od złożenia oświadczenia. Koszt odesłania ponosi Konsument. Zwracamy cenę wraz z kosztem najtańszej zwykłej dostawy; możemy wstrzymać się ze zwrotem do otrzymania książek lub dowodu ich odesłania.`,
        "6. W przypadku Pakietu zgoda z ust. 2 dotyczy wyłącznie treści cyfrowych; część drukowaną można zwrócić na zasadach z ust. 5. Sposób obliczenia ceny zwracanej części wymaga weryfikacji prawnej. [DO WERYFIKACJI]",
      ],
    },
    {
      id: "complaints",
      heading: "§8. Reklamacje",
      paragraphs: [
        `Sprzedawca odpowiada za zgodność treści cyfrowych i książek z umową. Jeśli coś nie działa, materiały nie odpowiadają opisowi albo książka dotarła uszkodzona, wadliwa lub nie dotarła wcale, napisz na ${CONTACT}, opisując problem i podając adres e-mail Konta.`,
        "Odpowiadamy na reklamacje w ciągu 14 dni. W razie braku zgodności z umową Konsument może żądać doprowadzenia treści do zgodności z umową, a w przypadkach przewidzianych przepisami — obniżenia ceny lub odstąpienia od umowy. Wadliwą lub uszkodzoną książkę wymieniamy na nasz koszt.",
      ],
    },
    {
      id: "licence",
      heading: "§9. Prawa autorskie i licencja",
      paragraphs: [
        "Wszystkie materiały Serwisu są chronione prawem autorskim. Licencja uprawnia wyłącznie do osobistej, niekomercyjnej nauki w ramach własnego Konta. Nie wolno ich kopiować, odsprzedawać ani udostępniać innym osobom.",
      ],
    },
    {
      id: "disputes",
      heading: "§10. Pozasądowe rozwiązywanie sporów",
      paragraphs: [
        "Konsument może skorzystać z bezpłatnej pomocy miejskiego lub powiatowego rzecznika konsumentów, organizacji konsumenckich oraz wojewódzkich inspektoratów Inspekcji Handlowej. Informacje są dostępne na stronie prawakonsumenta.uokik.gov.pl.",
      ],
    },
    {
      id: "privacy",
      heading: "§11. Dane osobowe",
      paragraphs: [
        "Zasady przetwarzania danych osobowych opisuje Polityka prywatności dostępna w stopce Serwisu.",
      ],
    },
    {
      id: "final",
      heading: "§12. Postanowienia końcowe",
      paragraphs: [
        "O zmianach Regulaminu informujemy z wyprzedzeniem co najmniej 14 dni. Zmiany nie dotyczą umów już zawartych w sposób niekorzystny dla Konsumenta, chyba że Konsument wyrazi na to zgodę.",
        "Regulamin podlega prawu polskiemu. Nie ogranicza on praw Konsumenta wynikających z bezwzględnie obowiązujących przepisów, w tym przepisów kraju zwykłego pobytu Konsumenta.",
      ],
    },
    {
      id: "withdrawal-form",
      heading: "Załącznik — wzór formularza odstąpienia od umowy",
      paragraphs: [
        "(formularz ten należy wypełnić i odesłać tylko w przypadku chęci odstąpienia od umowy)",
        `Adresat: ${SELLER}, ${CONTACT}`,
        "Ja/My(*) niniejszym informuję/informujemy(*) o moim/naszym odstąpieniu od umowy sprzedaży następujących rzeczy / o dostarczenie następujących treści cyfrowych / świadczenie usługi cyfrowej(*): …",
        "Data zawarcia umowy / odbioru(*): … · Imię i nazwisko konsumenta(-ów): … · Adres e-mail Konta: … · Data: …",
        "(*) Niepotrzebne skreślić.",
      ],
    },
  ],
};

export const TERMS_OF_SALE_EN: LegalDocument = {
  version: "regulamin-v8",
  date: "2026-12-29",
  status: "draft-pending-legal-review",
  title: "Verbysia terms of sale",
  reviewNote:
    "This is a draft pending legal review and an informational translation: the Polish version is binding. The seller's details and some clauses will be completed before real payments are switched on.",
  sections: [
    {
      id: "general",
      heading: "1. General",
      paragraphs: [
        `The website www.verbysia.com (the “Service”) is run by ${SELLER} (the “Seller”). Contact: ${CONTACT}.`,
        "These terms set out how to use the Service, how contracts for digital content and services are made, and how to complain. They are available free of charge before any contract, in a form you can save and print.",
      ],
    },
    {
      id: "services",
      heading: "2. What we offer",
      paragraphs: [
        "Verbysia is a self-study language platform with two courses: Spanish for Polish speakers (explanations in Polish) and Polish for Spanish speakers (explanations in Spanish). There are no live classes, and no particular level or fluency is guaranteed — results depend on regular study.",
        "Every licence is for one course: a purchase in one course, a Premium subscription included, gives no access to the other. One account can follow both courses.",
      ],
      items: [
        "Free: the account and, in each course, the material marked as free (including the 7-day challenge and the first A1 lessons); in the Spanish course also the listening test, a demo lesson and a sample of the book.",
        "One level (A1–C2) of a course — a one-off payment for all units of that level and its books in PDF, for the period shown with the product (by default with no end date, while the Service runs).",
        "A course's Premium — a monthly or yearly subscription giving access to every available level of that course while it is active. It does not include the PDF books.",
        "One level's printed books — the textbook and the workbook, printed to order and posted to an address in Poland or Spain. They give no access to the online course.",
        "One level's pack — the same printed books, their PDF version and the online course of that level.",
        "Spanish-course prices are in Polish złoty and Polish-course prices in euro; they are final prices: nothing is added at payment. We do not currently charge VAT. The prices of books and packs include delivery.",
      ],
    },
    {
      id: "requirements",
      heading: "3. Technical requirements and rules",
      paragraphs: [
        "You need an internet-connected device, an up-to-date browser with JavaScript and cookies enabled, and a working email address.",
        "You may not post unlawful content, share your account with others, or copy or distribute the Service's material.",
      ],
    },
    {
      id: "account",
      heading: "4. Account",
      paragraphs: [
        "The account is free and needs an email address and a password. The account contract has no end date.",
        "You can delete your account at any time in your profile. Deleting it ends access to every licence on the account.",
      ],
    },
    {
      id: "orders",
      heading: "5. Orders and payment",
      paragraphs: [
        "To buy, sign in, choose a product on the Prices or Books page, accept these terms and, if the purchase includes digital content, make the statement in section 7(2), then pay on the payment provider's page.",
        "Payments are handled by PayPal (Europe) S.à r.l. et Cie, S.C.A. The Seller never stores card details.",
        "The contract is made when the provider confirms the payment. Access is granted automatically, usually within seconds. We email a confirmation, including the statements you made, to your account's address.",
        "Lulu Press, Inc. prints and posts the books on our behalf. Printing and delivery usually take 2 to 4 weeks; we deliver within 30 days of the contract at the latest. The order's status and tracking number are shown in your Profile. If the address you gave is wrong, write to us as soon as possible: it cannot be changed once printing has started.",
      ],
    },
    {
      id: "subscriptions",
      heading: "6. Premium subscription",
      paragraphs: [
        "The subscription renews automatically for the next period (month or year) and is charged at the start of each period.",
        "You can cancel at any time in the billing portal (Profile → Payments and subscription). Cancelling takes effect at the end of the paid period; access stays active until then.",
        "If a renewal fails, we email you; access stays active for 3 days so you can update your payment method.",
      ],
    },
    {
      id: "withdrawal",
      heading: "7. Right of withdrawal",
      paragraphs: [
        "1. A consumer may withdraw from a distance contract within 14 days of making it, without giving a reason, by sending a statement before the deadline: with the online form linked at the foot of every page (www.verbysia.com/odstapienie; we email an acknowledgement) or to the Seller's email, for example using the form below.",
        "2. For digital content not supplied on a tangible medium, the right of withdrawal does not apply once the Seller has started performance with the consumer's express prior consent, after the consumer was told they would lose the right of withdrawal and acknowledged it, and the Seller sent a confirmation. You give this consent by ticking the box before going to payment; the confirmation comes by email.",
        "3. Withdrawal from the Premium subscription as a digital service, including any pro-rata settlement, is pending legal review. [TO BE REVIEWED]",
        "4. After a valid withdrawal we refund the payment without delay and within 14 days at the latest, using the same payment method, and access to the paid material ends.",
        `5. Printed books: a consumer may withdraw within 14 days of receiving the last book of the order, without giving a reason, with the online form or by writing to ${CONTACT}. We reply with the address to post them to within 14 days of the statement. The consumer pays for the return. We refund the price including the cost of the cheapest standard delivery; we may wait until we receive the books or proof that they were sent.`,
        "6. For a pack, the consent in point 2 covers the digital content only; the printed part can be returned under point 5. How the price of the returned part is worked out is pending legal review. [TO BE REVIEWED]",
      ],
    },
    {
      id: "complaints",
      heading: "8. Complaints",
      paragraphs: [
        `The Seller is responsible for the digital content and the books conforming to the contract. If something does not work, does not match its description, or a book arrives damaged or faulty or does not arrive, write to ${CONTACT} describing the problem and giving your account's email address.`,
        "We answer complaints within 14 days. If the content does not conform, a consumer may ask for it to be brought into conformity and, where the law provides, for a price reduction or to withdraw from the contract. We replace a faulty or damaged book at our own cost.",
      ],
    },
    {
      id: "licence",
      heading: "9. Copyright and licence",
      paragraphs: [
        "All material is protected by copyright. A licence allows personal, non-commercial study on your own account only. It may not be copied, resold or shared with others.",
      ],
    },
    {
      id: "disputes",
      heading: "10. Out-of-court dispute resolution",
      paragraphs: [
        "Consumers in Poland can get free help from municipal or district consumer ombudsmen, consumer organisations and the regional Trade Inspection offices. Information is available at prawakonsumenta.uokik.gov.pl.",
      ],
    },
    {
      id: "privacy",
      heading: "11. Personal data",
      paragraphs: [
        "How personal data is handled is described in the Privacy notice in the footer.",
      ],
    },
    {
      id: "final",
      heading: "12. Final provisions",
      paragraphs: [
        "We announce changes to these terms at least 14 days in advance. Changes do not affect contracts already made to a consumer's disadvantage unless the consumer agrees.",
        "These terms are governed by Polish law. They do not limit a consumer's rights under mandatory law, including the law of the consumer's country of habitual residence.",
      ],
    },
    {
      id: "withdrawal-form",
      heading: "Annex — model withdrawal form",
      paragraphs: [
        "(complete and return this form only if you wish to withdraw from the contract)",
        `To: ${SELLER}, ${CONTACT}`,
        "I/We(*) hereby give notice that I/we(*) withdraw from my/our(*) contract of sale of the following goods / for the supply of the following digital content / digital service(*): …",
        "Contract date / date received(*): … · Name of consumer(s): … · Account email: … · Date: …",
        "(*) Delete as appropriate.",
      ],
    },
  ],
};
