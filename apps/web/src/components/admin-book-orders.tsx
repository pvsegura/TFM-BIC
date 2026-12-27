import type { AdminBookOrder } from "@verbysia/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { formatDateTime, m } from "../i18n/index.js";
import {
  checkBookOrder,
  connectPrinter,
  fetchAdminBookOrders,
  printBookOrder,
} from "../services/admin-api.js";
import { ApiError, errorMessage } from "../services/api-error.js";

const t = m.admin.books;
const button =
  "rounded-lg border border-primary px-3 py-1.5 text-sm font-bold disabled:opacity-50 dark:border-surface";

const actionError = (error: unknown): string =>
  error instanceof ApiError && error.status === 409 ? t.notNow : errorMessage(error);

/** Admin tab: the printed-book orders, what went wrong with one, and sending it again. */
export function AdminBookOrders() {
  const queryClient = useQueryClient();
  const orders = useQuery({ queryKey: ["admin", "book-orders"], queryFn: fetchAdminBookOrders });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin"] });
  const connect = useMutation({ mutationFn: connectPrinter });
  const act = useMutation({
    mutationFn: ({ id, action }: { id: string; action: "print" | "check" }) =>
      action === "print" ? printBookOrder(id) : checkBookOrder(id),
    onSettled: refresh,
  });
  if (orders.isError) return <p role="alert">{errorMessage(orders.error)}</p>;
  if (!orders.data) return <p>{m.common.loading}</p>;
  if (!orders.data.printingEnabled && orders.data.orders.length === 0)
    return <p className="max-w-3xl rounded-xl bg-accent/15 px-4 py-3 text-sm">{t.notConfigured}</p>;
  return (
    <div className="space-y-4">
      {orders.data.printingEnabled ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className={button}
            disabled={connect.isPending}
            onClick={() => connect.mutate()}
          >
            {t.connect}
          </button>
          <p className="text-sm" role="status">
            {connect.isSuccess ? t.connected : t.connectNote}
          </p>
          {connect.isError ? <p role="alert">{errorMessage(connect.error)}</p> : null}
        </div>
      ) : (
        <p className="max-w-3xl rounded-xl bg-accent/15 px-4 py-3 text-sm">{t.notConfigured}</p>
      )}
      {act.isError ? <p role="alert">{actionError(act.error)}</p> : null}
      {orders.data.orders.length === 0 ? <p>{t.none}</p> : null}
      <ul className="space-y-3">
        {orders.data.orders.map((order) => (
          <li
            key={order.id}
            className="rounded-xl border border-primary/15 p-4 text-sm dark:border-surface/15"
          >
            <OrderFacts order={order} />
            <div className="mt-3 flex flex-wrap gap-2">
              {order.status === "paid" || order.status === "sending" ? (
                <button
                  type="button"
                  className={button}
                  disabled={act.isPending}
                  onClick={() => act.mutate({ id: order.id, action: "print" })}
                >
                  {t.print}
                </button>
              ) : null}
              {order.printJobId ? (
                <button
                  type="button"
                  className={button}
                  disabled={act.isPending}
                  onClick={() => act.mutate({ id: order.id, action: "check" })}
                >
                  {t.check}
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function OrderFacts({ order }: { order: AdminBookOrder }) {
  const { address } = order;
  return (
    <>
      <p className="font-bold">
        {order.productId} · {m.marketing.myBooks.statuses[order.status]}
      </p>
      <p>{formatDateTime(order.createdAt)}</p>
      <p>
        {[
          address.name,
          address.street1,
          address.street2,
          `${address.postcode} ${address.city}`,
          address.country,
          address.phone,
        ]
          .filter(Boolean)
          .join(", ")}
      </p>
      {order.printJobId ? (
        <p>
          {t.job} {order.printJobId}
          {order.trackingId ? ` · ${m.marketing.myBooks.tracking} ${order.trackingId}` : ""}
        </p>
      ) : null}
      {order.problem ? (
        <p role="note" className="mt-1 font-bold text-danger">
          {t.problem} {order.problem}
        </p>
      ) : null}
    </>
  );
}
