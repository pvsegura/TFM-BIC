import { WITHDRAWAL_LIMITS, withdrawalRequestSchema } from "@verbysia/contracts";
import { TextField } from "@verbysia/ui";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { useLocation } from "react-router";

import { Link } from "../../components/app-link.js";
import { useCurrentUser } from "../../hooks/use-current-user.js";
import { formatDateTime, LANGUAGE, m } from "../../i18n/index.js";
import { errorMessage } from "../../services/api-error.js";
import { sendWithdrawal } from "../../services/commerce-api.js";

const t = m.marketing.withdrawal;
type Field = keyof typeof t.errors;

/** The order a "withdraw" link on the learner's own order passes along. */
function orderFrom(state: unknown): string {
  const order = (state as { order?: unknown } | null)?.order;
  return typeof order === "string" ? order : "";
}

/**
 * The online withdrawal function: the footer's link opens it, and its one button confirms. It needs
 * no account, and asks only who withdraws, from which order, and where to send the acknowledgement.
 */
export function WithdrawalPage() {
  const { data: user } = useCurrentUser();
  const location = useLocation();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const send = useMutation({ mutationFn: sendWithdrawal });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = withdrawalRequestSchema.safeParse({
      ...Object.fromEntries(new FormData(event.currentTarget)),
      language: LANGUAGE,
    });
    const invalid = new Set(parsed.error?.issues.map((issue) => issue.path[0]));
    setErrors(Object.fromEntries(Object.entries(t.errors).filter(([field]) => invalid.has(field))));
    if (parsed.success) send.mutate(parsed.data);
  }

  return (
    <section aria-labelledby="withdrawal-heading" className="mx-auto max-w-xl py-10">
      <h1 id="withdrawal-heading" className="text-2xl font-semibold">
        {t.title}
      </h1>
      {send.isSuccess ? (
        <p role="status" className="mt-6">
          {t.received(formatDateTime(send.data.receivedAt))}{" "}
          {send.data.acknowledged ? t.emailed(send.variables.email) : t.notEmailed}
        </p>
      ) : (
        <>
          <p className="mt-4">{t.lead}</p>
          <p className="mt-2 text-sm">
            {t.digitalNote}{" "}
            <Link to="/regulamin#terms-withdrawal" className="underline">
              {t.termsLink}
            </Link>
          </p>
          <form noValidate onSubmit={submit} className="mt-6 flex flex-col gap-4">
            <TextField
              label={t.name}
              name="name"
              autoComplete="name"
              maxLength={WITHDRAWAL_LIMITS.name}
              error={errors.name}
            />
            <TextField
              key={user?.email}
              label={t.email}
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={user?.email}
              maxLength={WITHDRAWAL_LIMITS.email}
              error={errors.email}
            />
            <TextField
              label={t.order}
              name="order"
              defaultValue={orderFrom(location.state)}
              maxLength={WITHDRAWAL_LIMITS.order}
              error={errors.order}
            />
            <button
              type="submit"
              disabled={send.isPending}
              className="self-start rounded-full bg-accent px-5 py-3 font-display font-bold text-primary disabled:opacity-50"
            >
              {t.confirm}
            </button>
            {send.isError ? (
              <p role="alert" className="text-sm text-danger">
                {t.failed} {errorMessage(send.error)}
              </p>
            ) : null}
          </form>
        </>
      )}
    </section>
  );
}
