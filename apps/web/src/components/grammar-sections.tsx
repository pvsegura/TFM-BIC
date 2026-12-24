import type { GrammarTopicResponse } from "@verbysia/contracts";

import { WordAudioButton } from "./word-audio-button.js";

type Section = GrammarTopicResponse["sections"][number];

/** A table cell: the text, plus a play button when the column is spoken and a clip exists. */
function Cell({
  text,
  clips,
  lang,
}: {
  text: string;
  clips?: Map<string, string> | undefined;
  lang?: string | undefined;
}) {
  const url = lang ? clips?.get(text.trim()) : undefined;
  if (!url || !lang) return <>{text}</>;
  return (
    <span className="inline-flex items-center gap-2">
      <span lang={lang}>{text}</span>
      <WordAudioButton url={url} word={text} lang={lang} />
    </span>
  );
}

function Table({
  table,
  clips,
  lang,
}: {
  table: NonNullable<Section["table"]>;
  clips?: Map<string, string> | undefined;
  lang: string;
}) {
  const spoken = (column: number) => table.speak?.includes(column) ?? false;
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-primary/15 dark:border-surface/15">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption ? (
          <caption className="px-3 pt-2 text-left text-xs text-primary/70 dark:text-surface/70">
            {table.caption}
          </caption>
        ) : null}
        <thead>
          <tr className="bg-paper-shade dark:bg-night-paper">
            {table.columns.map((column, i) => (
              <th key={i} scope="col" className="px-3 py-2 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r} className="border-t border-primary/10 dark:border-surface/10">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row" className="px-3 py-2 font-medium">
                    <Cell text={cell} clips={clips} lang={spoken(c) ? lang : undefined} />
                  </th>
                ) : (
                  <td key={c} className="px-3 py-2">
                    <Cell text={cell} clips={clips} lang={spoken(c) ? lang : undefined} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The body of a grammar explanation: headings, notes, tables and examples. Shared by the grammar
 * reference (with audio clips) and the public guides (without).
 */
export function GrammarSections({
  sections,
  language,
  clips,
}: {
  sections: readonly Section[];
  /** The language being taught, for the examples' `lang`. */
  language: string;
  clips?: Map<string, string> | undefined;
}) {
  return (
    <>
      {sections.map((section, i) => (
        <section key={i} className="mt-8">
          {section.heading ? <h2 className="text-xl font-semibold">{section.heading}</h2> : null}
          {section.text ? <p className="mt-2 max-w-3xl leading-relaxed">{section.text}</p> : null}
          {section.table ? <Table table={section.table} clips={clips} lang={language} /> : null}
          {section.examples ? (
            <ul className="mt-3 grid gap-2">
              {section.examples.map((example, j) => (
                <li
                  key={j}
                  className="rounded-lg border-l-4 border-accent bg-paper-shade/60 px-3 py-2 dark:bg-night-paper/60"
                >
                  <p className="font-medium" lang={language}>
                    {example.text}
                  </p>
                  <p className="text-sm text-primary/75 dark:text-surface/75">
                    {example.translation}
                  </p>
                  {example.note ? (
                    <p className="mt-0.5 text-xs text-primary/65 dark:text-surface/65">
                      {example.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </>
  );
}
