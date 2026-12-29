import type { BookDownloadRequest, MyBooksResponse } from "@verbysia/contracts";
import { useMutation, useQuery } from "@tanstack/react-query";

import { COURSES } from "../course/courses.js";
import { formatDate, m } from "../i18n/index.js";
import { Link } from "./app-link.js";
import { errorMessage } from "../services/api-error.js";
import { fetchBookUrl, fetchMyBooks } from "../services/commerce-api.js";

const t = m.marketing.myBooks;
const PARTS: readonly BookDownloadRequest["part"][] = ["podrecznik", "zeszyt"];

/**
 * Profile section: the learner's printed orders and the PDFs of the levels they can open. Absent
 * while there is neither, so it never advertises something the learner does not have.
 */
export function MyBooksSection() {
  const books = useQuery({ queryKey: ["me", "books"], queryFn: fetchMyBooks });
  if (!books.data || (books.data.orders.length === 0 && books.data.downloads.length === 0))
    return null;
  const { orders, downloads } = books.data;
  return (
    <section aria-labelledby="my-books-heading" className="mt-10">
      <h2 id="my-books-heading" className="text-xl font-semibold">
        {t.title}
      </h2>
      {orders.length > 0 ? (
        <ul className="mt-3 space-y-3">
          {orders.map((order) => (
            <Order key={order.id} order={order} />
          ))}
        </ul>
      ) : null}
      {downloads.length > 0 ? <Downloads levels={downloads} /> : null}
    </section>
  );
}

function Order({ order }: { order: MyBooksResponse["orders"][number] }) {
  return (
    <li className="rounded-xl border border-primary/15 p-4 dark:border-surface/15">
      <p className="font-bold">{order.productName}</p>
      <p className="text-sm">
        {formatDate(order.createdAt)} · {t.statuses[order.status]}
      </p>
      {order.trackingId ? (
        <p className="mt-1 text-sm">
          {t.tracking}{" "}
          {order.trackingUrl ? (
            <a
              href={order.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              {order.trackingId}
            </a>
          ) : (
            order.trackingId
          )}
        </p>
      ) : null}
      {order.status === "awaiting_payment" || order.status === "cancelled" ? null : (
        <Link
          to="/odstapienie"
          state={{ order: `${order.productName}, ${formatDate(order.createdAt)}` }}
          className="mt-1 inline-block text-sm underline"
        >
          {m.marketing.withdrawal.orderLink}
        </Link>
      )}
    </li>
  );
}

function Downloads({ levels }: { levels: MyBooksResponse["downloads"] }) {
  const download = useMutation({
    mutationFn: fetchBookUrl,
    // The storage sends the file as an attachment, so the page stays where it is.
    onSuccess: (url) => {
      window.location.assign(url);
    },
  });
  return (
    <div className="mt-5">
      <h3 className="font-semibold">{t.downloadsTitle}</h3>
      <p className="text-sm text-primary/80 dark:text-surface/80">{t.downloadsBody}</p>
      <ul className="mt-2 space-y-2">
        {levels.map((level) => {
          const course = COURSES.find((c) => c.id === level.courseId)?.name ?? level.courseId;
          const name = `${course} · ${level.levelId.toUpperCase()}`;
          return (
            <li key={name} className="flex flex-wrap items-center gap-2 text-sm">
              <span className="min-w-56">{name}</span>
              {PARTS.map((part) => (
                <button
                  key={part}
                  type="button"
                  disabled={download.isPending}
                  aria-label={`${t.parts[part]} — ${name}`}
                  onClick={() => download.mutate({ ...level, part })}
                  className="rounded-md border border-primary px-3 py-1.5 font-medium disabled:opacity-50 dark:border-surface"
                >
                  {t.parts[part]}
                </button>
              ))}
            </li>
          );
        })}
      </ul>
      {download.isError ? (
        <p role="alert" className="mt-2 text-sm">
          {t.downloadError} {errorMessage(download.error)}
        </p>
      ) : null}
    </div>
  );
}
