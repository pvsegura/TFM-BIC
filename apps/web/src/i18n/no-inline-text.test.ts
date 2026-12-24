// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import ts from "typescript";
import { describe, expect, it } from "vitest";

const SRC = fileURLToPath(new URL("../", import.meta.url));
/** Attributes whose text a person reads or hears. */
const TEXT_ATTRIBUTES = new Set(["aria-label", "alt", "title", "placeholder", "label", "message"]);
/** Names that are the same in every language. */
const NAMES = /Verbysia|WhatsApp|Email|Premium/g;

function inlineTexts(file: string): string[] {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const found: string[] = [];
  const visit = (node: ts.Node): void => {
    const text = ts.isJsxText(node)
      ? node.text
      : ts.isJsxAttribute(node) &&
          TEXT_ATTRIBUTES.has(node.name.getText()) &&
          node.initializer &&
          ts.isStringLiteral(node.initializer)
        ? node.initializer.text
        : "";
    if (/\p{L}{2}/u.test(text.replace(NAMES, ""))) {
      const { line } = source.getLineAndCharacterOfPosition(node.getStart());
      found.push(`${relative(SRC, file)}:${String(line + 1)} ${text.trim()}`);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

describe("interface texts", () => {
  it("come from the message catalogs, never written inside a component", () => {
    const files = readdirSync(SRC, { recursive: true, encoding: "utf8" })
      .filter((name) => name.endsWith(".tsx") && !name.endsWith(".test.tsx"))
      .map((name) => join(SRC, name));

    expect(files.length).toBeGreaterThan(50);
    expect(files.flatMap(inlineTexts)).toEqual([]);
  });
});
