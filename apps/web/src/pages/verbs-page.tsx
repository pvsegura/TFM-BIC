import type { VerbResponse, VerbSummaryResponse } from "@verbysia/contracts";
import { useState } from "react";
import { useSearchParams } from "react-router";

import { Link } from "../components/app-link.js";
import { LoadError } from "../components/catalog-notices.js";
import { useLanguages } from "../hooks/use-catalog.js";
import { useVerb, useVerbTables, useVerbTablesOf } from "../hooks/use-verbs.js";
import { m } from "../i18n/index.js";
import { useCourse } from "../course/use-course.js";

const t = m.study.verbs;

const enc = encodeURIComponent;

/** Accent-insensitive matching, so "reir" finds "reír" and "robic" finds "robić". */
function normalise(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/ł/g, "l")
    .toLowerCase();
}

const PRONUNCIATION = "font-mono text-xs text-primary/65 dark:text-surface/65";

/**
 * Verb tables: every verb of a language as one collapsed row (infinitive, translation,
 * pronunciation); opening a row fetches and shows its full conjugation — every tense, the
 * non-finite forms and the verb + verb constructions — each form with its pronunciation.
 * Public and read-only: nothing here records progress.
 */
export function VerbsPage() {
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState("");
  const [tableFilter, setTableFilter] = useState<string | null>(null);
  const languagesQuery = useLanguages();
  const languages = languagesQuery.data?.languages ?? [];
  // Only languages that have verb tables are offered; the course's own language opens by default.
  const course = useCourse();
  const perLanguage = useVerbTablesOf(languages.map((l) => l.code));
  const withVerbs = languages.filter((_, i) => (perLanguage[i]?.data?.tables.length ?? 0) > 0);
  const settled = perLanguage.every((q) => !q.isPending);
  const languageCode =
    searchParams.get("language") ??
    withVerbs.find((l) => l.code === course.language)?.code ??
    withVerbs[0]?.code ??
    (settled ? languages[0]?.code : undefined);
  const language = languages.find((l) => l.code === languageCode);
  const tablesQuery = useVerbTables(languageCode);

  const needle = normalise(filter.trim());
  const tables = (tablesQuery.data?.tables ?? [])
    .filter((table) => tableFilter === null || table.id === tableFilter)
    .map((table) => ({
      ...table,
      verbs: table.verbs.filter(
        (verb) =>
          needle === "" || normalise(`${verb.infinitive} ${verb.translation}`).includes(needle),
      ),
    }));
  const total = (tablesQuery.data?.tables ?? []).reduce(
    (sum, table) => sum + table.verbs.length,
    0,
  );
  const shown = tables.reduce((sum, table) => sum + table.verbs.length, 0);

  return (
    <div className="mx-auto max-w-5xl py-8">
      <h1 className="font-display text-3xl font-bold tracking-tight">{t.title}</h1>
      {withVerbs.length > 1 ? (
        <nav aria-label={t.languageNav} className="mt-3 flex flex-wrap gap-2">
          {withVerbs.map((l) => (
            <Link
              key={l.code}
              to={`/learn/verbs?language=${enc(l.code)}`}
              aria-current={l.code === languageCode ? "page" : undefined}
              className={`rounded-full border px-3 py-1 text-sm ${
                l.code === languageCode
                  ? "border-accent bg-accent/15 font-semibold"
                  : "border-primary/25 hover:border-accent dark:border-surface/25"
              }`}
            >
              <span lang={l.code}>{l.name}</span>
            </Link>
          ))}
        </nav>
      ) : null}
      <p className="mt-2 max-w-2xl text-primary/75 dark:text-surface/75">
        {t.intro(language?.name ?? null)}
      </p>
      <p className="mt-2 max-w-2xl text-sm text-primary/65 dark:text-surface/65">
        {t.pronunciationNote}
      </p>

      <div className="mt-5 flex flex-wrap items-end gap-4">
        <label className="block w-full max-w-md">
          <span className="text-sm font-medium">{t.search}</span>
          <input
            type="search"
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
            }}
            placeholder={t.searchPlaceholder}
            className="mt-1 w-full rounded-md border border-primary/25 bg-surface px-3 py-2 text-sm dark:border-surface/25 dark:bg-night-paper"
          />
        </label>
        {(tablesQuery.data?.tables.length ?? 0) > 1 ? (
          <div role="group" aria-label={t.title} className="flex flex-wrap gap-2">
            {[{ id: null, title: t.all }, ...(tablesQuery.data?.tables ?? [])].map((table) => (
              <button
                key={table.id ?? "all"}
                type="button"
                aria-pressed={tableFilter === table.id}
                onClick={() => {
                  setTableFilter(table.id);
                }}
                className={`rounded-full border px-3 py-1 text-sm ${
                  tableFilter === table.id
                    ? "border-accent bg-accent/15 font-semibold"
                    : "border-primary/25 hover:border-accent dark:border-surface/25"
                }`}
              >
                {table.title}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {tablesQuery.isPending ? (
        <p role="status" className="mt-6">
          {t.loading}
        </p>
      ) : null}
      {tablesQuery.isError ? (
        <LoadError message={t.loadError} onRetry={() => void tablesQuery.refetch()} />
      ) : null}
      {tablesQuery.isSuccess ? (
        total === 0 ? (
          <p className="mt-6">{t.emptyLanguage}</p>
        ) : shown === 0 ? (
          <p className="mt-6">{t.emptySearch}</p>
        ) : (
          <p className="mt-4 text-sm text-primary/65 dark:text-surface/65" aria-live="polite">
            {t.shown(String(shown), String(total))}
          </p>
        )
      ) : null}

      {tables.map((table) =>
        table.verbs.length === 0 ? null : (
          <section key={table.id} aria-labelledby={`verbs-${table.id}`} className="mt-8">
            <h2 id={`verbs-${table.id}`} className="text-xl font-semibold">
              {table.title}
            </h2>
            <p className="mt-1 text-sm text-primary/75 dark:text-surface/75">{table.description}</p>
            <ul className="mt-3 divide-y divide-primary/10 rounded-xl border border-primary/15 dark:divide-surface/10 dark:border-surface/15">
              {table.verbs.map((verb) => (
                <li key={verb.id}>
                  <VerbRow verb={verb} languageCode={languageCode} />
                </li>
              ))}
            </ul>
          </section>
        ),
      )}
    </div>
  );
}

function VerbRow({
  verb,
  languageCode,
}: {
  verb: VerbSummaryResponse;
  languageCode: string | undefined;
}) {
  const [open, setOpen] = useState(false);
  return (
    <details
      onToggle={(event) => {
        setOpen(event.currentTarget.open);
      }}
      className="group"
    >
      <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-3 gap-y-1 px-4 py-3 hover:bg-accent/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
        <span
          aria-hidden="true"
          className="w-3 text-accent transition-transform group-open:rotate-90"
        >
          ›
        </span>
        <span lang={languageCode} className="font-semibold">
          {verb.infinitive}
        </span>
        <span className="text-primary/80 dark:text-surface/80">— {verb.translation}</span>
        <span className={PRONUNCIATION}>{verb.pronunciation}</span>
      </summary>
      {open ? <VerbDetail verbId={verb.id} languageCode={languageCode} /> : null}
    </details>
  );
}

function VerbDetail({
  verbId,
  languageCode,
}: {
  verbId: string;
  languageCode: string | undefined;
}) {
  const query = useVerb(verbId);
  if (query.isPending) {
    return (
      <p role="status" className="px-4 pb-4 text-sm">
        {t.loadingVerb}
      </p>
    );
  }
  if (query.isError) {
    return (
      <div className="px-4 pb-4">
        <LoadError message={t.verbLoadError} onRetry={() => void query.refetch()} />
      </div>
    );
  }
  return <Conjugation verb={query.data} languageCode={languageCode} />;
}

function Spoken({
  text,
  pronunciation,
  languageCode,
}: {
  text: string;
  pronunciation: string;
  languageCode: string | undefined;
}) {
  return (
    <>
      <span lang={languageCode} className="font-medium">
        {text}
      </span>{" "}
      <span className={PRONUNCIATION}>{pronunciation}</span>
    </>
  );
}

function Conjugation({
  verb,
  languageCode,
}: {
  verb: VerbResponse;
  languageCode: string | undefined;
}) {
  return (
    <div className="space-y-6 border-t border-primary/10 px-4 py-5 dark:border-surface/10">
      {verb.forms.length > 0 ? (
        <section aria-label={t.forms}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-primary/70 dark:text-surface/70">
            {t.forms}
          </h3>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2">
            {verb.forms.map((form) => (
              <div key={form.name}>
                <dt className="text-sm">
                  <span lang={languageCode} className="font-semibold">
                    {form.name}
                  </span>{" "}
                  <span className="text-primary/70 dark:text-surface/70">— {form.translation}</span>
                </dt>
                <dd>
                  <Spoken
                    text={form.text}
                    pronunciation={form.pronunciation}
                    languageCode={languageCode}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        {verb.tenses.map((tense) => (
          <table
            key={tense.id}
            className="w-full table-fixed border-collapse rounded-lg border border-primary/15 text-sm dark:border-surface/15"
          >
            <caption className="px-3 pt-2 pb-1 text-left">
              <span lang={languageCode} className="font-semibold">
                {tense.name}
              </span>
              <span className="block text-xs text-primary/70 dark:text-surface/70">
                {tense.translation}
              </span>
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">{t.person}</th>
                <th scope="col">{t.form}</th>
              </tr>
            </thead>
            <tbody>
              {tense.rows.map((row) => (
                <tr key={row.person} className="border-t border-primary/10 dark:border-surface/10">
                  <th
                    scope="row"
                    lang={languageCode}
                    className="w-2/5 px-3 break-words py-1.5 text-left font-normal text-primary/70 dark:text-surface/70"
                  >
                    {row.person}
                  </th>
                  <td className="px-3 py-1.5 break-words">
                    {row.text === null ? (
                      <span aria-hidden="true">—</span>
                    ) : (
                      <Spoken
                        text={row.text}
                        pronunciation={row.pronunciation ?? ""}
                        languageCode={languageCode}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>

      {verb.constructions.length > 0 ? (
        <section aria-label={t.constructions}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-primary/70 dark:text-surface/70">
            {t.constructions}
          </h3>
          <p className="mt-1 text-xs text-primary/65 dark:text-surface/65">{t.constructionsNote}</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="text-left text-xs text-primary/70 dark:text-surface/70">
                  <th scope="col" className="px-2 py-1.5 font-medium">
                    {t.pattern}
                  </th>
                  <th scope="col" className="px-2 py-1.5 font-medium">
                    {t.example}
                  </th>
                  <th scope="col" className="px-2 py-1.5 font-medium">
                    {t.meaning}
                  </th>
                </tr>
              </thead>
              <tbody>
                {verb.constructions.map((construction) => (
                  <tr
                    key={construction.pattern}
                    className="border-t border-primary/10 align-top dark:border-surface/10"
                  >
                    <td lang={languageCode} className="px-2 py-1.5 whitespace-nowrap">
                      {construction.pattern}
                    </td>
                    <td className="px-2 py-1.5">
                      <Spoken
                        text={construction.text}
                        pronunciation={construction.pronunciation}
                        languageCode={languageCode}
                      />
                    </td>
                    <td className="px-2 py-1.5 text-primary/80 dark:text-surface/80">
                      {construction.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}
