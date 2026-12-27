import {
  ADDRESS_LIMITS,
  shippingAddressSchema,
  type PaymentMethod,
  type PublicProduct,
  type ShippingAddressInput,
} from "@verbysia/contracts";
import { TextField } from "@verbysia/ui";
import { useMutation } from "@tanstack/react-query";
import { useId, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { ACTIVE_COURSE } from "../course/courses.js";
import { useCurrentUser } from "../hooks/use-current-user.js";
import { formatPrice, m } from "../i18n/index.js";
import { startBookOrder } from "../services/commerce-api.js";
import { Link } from "./app-link.js";
import { checkoutError } from "./checkout-error.js";

const t = m.marketing.bookOrder;
const payments = m.marketing.payments;
type Field = keyof typeof t.errors;
type Errors = Partial<Record<Field, string>>;

const isField = (key: unknown): key is Field => typeof key === "string" && key in t.errors;

/** The form's values as the API expects them, or what to correct (one message per field). */
function readAddress(
  form: HTMLFormElement,
): { address: ShippingAddressInput } | { errors: Errors } {
  const values = Object.fromEntries(new FormData(form));
  const parsed = shippingAddressSchema.safeParse({
    ...values,
    street2: values.street2 === "" ? null : values.street2,
  });
  if (parsed.success) return { address: parsed.data };
  const errors: Errors = {};
  for (const { path } of parsed.error.issues)
    if (isField(path[0])) errors[path[0]] = t.errors[path[0]];
  return { errors };
}

/**
 * "Order": asks for the delivery address and the consents, then sends the learner to the payment
 * page. The digital-content consent is asked only when the order opens the online course (a pack):
 * paper books can always be returned. The server checks the address and the consents again.
 */
export function BookOrderForm({ product }: { product: PublicProduct }) {
  const { data: user } = useCurrentUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const order = useMutation({
    mutationFn: ({ address, method }: { address: ShippingAddressInput; method: PaymentMethod }) =>
      startBookOrder({
        productId: product.id,
        method,
        acceptTerms: true,
        startDeliveryNow: product.delivery === "pack",
        address,
      }),
    onSuccess: (url) => {
      window.location.assign(url);
    },
  });
  const busy = order.isPending || order.isSuccess;

  if (!open || !user)
    return (
      <>
        <button
          type="button"
          disabled={!product.purchasable}
          className="mt-5 rounded-full bg-primary px-5 py-3 font-display font-bold text-surface disabled:cursor-not-allowed disabled:opacity-50 dark:bg-surface dark:text-primary"
          onClick={() => {
            if (user) setOpen(true);
            else void navigate("/register", { state: { from: { pathname: ACTIVE_COURSE.books } } });
          }}
        >
          {product.purchasable ? t.start : t.soon}
        </button>
        {!user && product.purchasable ? (
          <p className="mt-2 text-xs">{payments.loginFirst}</p>
        ) : null}
      </>
    );
  return (
    <AddressForm
      product={product}
      busy={busy}
      error={order.isError ? checkoutError(order.error) : null}
      onOrder={(address, method) => order.mutate({ address, method })}
      onCancel={() => setOpen(false)}
    />
  );
}

function AddressForm({
  product,
  busy,
  error,
  onOrder,
  onCancel,
}: {
  product: PublicProduct;
  busy: boolean;
  error: string | null;
  onOrder: (address: ShippingAddressInput, method: PaymentMethod) => void;
  onCancel: () => void;
}) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [terms, setTerms] = useState(false);
  const [delivery, setDelivery] = useState(false);
  const pack = product.delivery === "pack";
  const ready = terms && (delivery || !pack);

  function submit(method: PaymentMethod) {
    if (!form.current) return;
    const result = readAddress(form.current);
    setErrors("errors" in result ? result.errors : {});
    if ("address" in result) onOrder(result.address, method);
  }

  return (
    <form
      ref={form}
      noValidate
      aria-label={t.formLabel(product.name)}
      onSubmit={(event) => event.preventDefault()}
      className="mt-4 flex flex-col gap-3 border-t border-primary/10 pt-4 dark:border-surface/10"
    >
      <p className="font-bold">{t.addressTitle}</p>
      <TextField
        label={t.name}
        name="name"
        autoComplete="name"
        maxLength={ADDRESS_LIMITS.name}
        error={errors.name}
      />
      <TextField
        label={t.street1}
        name="street1"
        autoComplete="address-line1"
        maxLength={ADDRESS_LIMITS.street}
        error={errors.street1}
      />
      <TextField
        label={t.street2}
        name="street2"
        autoComplete="address-line2"
        maxLength={ADDRESS_LIMITS.street}
        error={errors.street2}
      />
      <TextField
        label={t.postcode}
        name="postcode"
        autoComplete="postal-code"
        maxLength={10}
        error={errors.postcode}
      />
      <TextField
        label={t.city}
        name="city"
        autoComplete="address-level2"
        maxLength={ADDRESS_LIMITS.city}
        error={errors.city}
      />
      <label className="flex flex-col gap-1 text-sm font-medium" htmlFor={`${id}-country`}>
        {t.country}
        <select
          id={`${id}-country`}
          name="country"
          defaultValue={ACTIVE_COURSE.instruction === "es" ? "ES" : "PL"}
          className="rounded-md border border-primary/30 bg-transparent px-3 py-2 dark:border-surface/30 dark:bg-night-paper"
        >
          <option value="PL">{t.countries.PL}</option>
          <option value="ES">{t.countries.ES}</option>
        </select>
      </label>
      <TextField
        label={t.phone}
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={ADDRESS_LIMITS.phone}
        error={errors.phone}
      />
      <p className="text-xs text-primary/70 dark:text-surface/70">{t.privacy}</p>

      <label htmlFor={`${id}-terms`} className="flex gap-2 text-sm">
        <input
          id={`${id}-terms`}
          type="checkbox"
          checked={terms}
          onChange={(event) => setTerms(event.target.checked)}
          className="mt-1"
        />
        <span>
          {payments.consentTermsBefore}
          <Link to="/regulamin" className="underline">
            {payments.consentTermsLink}
          </Link>
          {payments.consentTermsAfter}
        </span>
      </label>
      {pack ? (
        <label htmlFor={`${id}-delivery`} className="flex gap-2 text-sm">
          <input
            id={`${id}-delivery`}
            type="checkbox"
            checked={delivery}
            onChange={(event) => setDelivery(event.target.checked)}
            className="mt-1"
          />
          <span>{t.packConsent}</span>
        </label>
      ) : null}

      <p className="font-bold">{t.total(formatPrice(product.priceMinor, product.currency))}</p>
      <div className="flex flex-wrap gap-2">
        {product.paymentMethods.map((method) => (
          <button
            key={method}
            type="button"
            disabled={!ready || busy}
            onClick={() => submit(method)}
            className="rounded-full bg-accent px-5 py-3 font-display font-bold text-primary disabled:opacity-50"
          >
            {busy
              ? payments.redirecting
              : method === "paypal"
                ? payments.payWithPayPal
                : payments.payWithCard}
          </button>
        ))}
        <button type="button" onClick={onCancel} className="px-4 py-2 underline">
          {payments.consentCancel}
        </button>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </form>
  );
}
