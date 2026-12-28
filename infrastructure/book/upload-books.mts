/**
 * Uploads the generated books to the private storage the shop prints and serves them from.
 *
 *   packages/data/node_modules/.bin/tsx infrastructure/book/upload-books.mts [--level a1] [--draft]
 *
 * The storage's settings (BOOKS_STORAGE_*, the same four as on the server, with a token that can
 * write) are read from the environment or from `.env.books.local` in the repository root, which
 * git ignores. A book that still has unfinished legal details ("[… PENDIENTE]") is refused: it
 * would be printed and sold like that. `--draft` uploads it anyway, to test with Lulu's sandbox.
 *
 * `--check` uploads nothing: it tells where the key can read, to find out why an upload is refused.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { S3BookFiles } from "../../packages/data/src/commerce/s3-book-files.js";
import {
  BOOK_LEVELS,
  BOOK_PARTS,
  bookFileKey,
  type BookFileKind,
} from "../../packages/domain/src/commerce/book-order.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const envFile = path.join(root, ".env.books.local");
if (existsSync(envFile)) process.loadEnvFile(envFile);

/** Course id → how generate-books.mts names it in its files. */
const COURSES = { "es-pl": "es", "pl-es": "pl-es" } as const;
const PART_FILES = { podrecznik: "podrecznik", zeszyt: "zeszyt-cwiczen" } as const;
const KIND_FILES: Record<BookFileKind, string> = {
  interior: "print",
  cover: "okladka",
  digital: "digital",
};
const UNFINISHED = /\[[^\]]*(?:PENDIENTE|DO UZUPEŁNIENIA)[^\]]*\]/;

function setting(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set (see .env.example and LIBROS-IMPRESOS.md).`);
  return value;
}

/**
 * Asks for a file that does not exist, at each address the bucket could have: "not found" means
 * the key can read there, a refusal that it cannot. Never prints a key or the account's id.
 */
async function check() {
  const bucket = setting("BOOKS_STORAGE_BUCKET");
  const { protocol, host, pathname } = new URL(setting("BOOKS_STORAGE_ENDPOINT"));
  const [account = "", ...rest] = host.split(".");
  console.log(`Address in the settings: ${protocol}//<account>.${rest.join(".")}${pathname}`);
  console.log(
    `Account id looks right (32 letters a-f and digits): ${String(/^[0-9a-f]{32}$/.test(account))}`,
  );
  console.log(`Bucket in the settings: "${bucket}"`);
  for (const [name, domain] of [
    ["European Union", "eu.r2.cloudflarestorage.com"],
    ["no jurisdiction", "r2.cloudflarestorage.com"],
  ] as const) {
    const files = new S3BookFiles({
      endpoint: `https://${account}.${domain}`,
      bucket,
      accessKeyId: setting("BOOKS_STORAGE_ACCESS_KEY_ID"),
      secretAccessKey: setting("BOOKS_STORAGE_SECRET_ACCESS_KEY"),
    });
    const answer = await files.exists("check/does-not-exist").then(
      () => "can read (or the bucket is not there)",
      (error: unknown) => (error instanceof Error ? error.message : String(error)),
    );
    console.log(`${name}: ${answer}`);
  }
}

async function main() {
  const at = process.argv.indexOf("--level");
  const only = at >= 0 ? process.argv[at + 1] : undefined;
  const levels = BOOK_LEVELS.filter((level) => !only || level === only);
  if (levels.length === 0) throw new Error(`Unknown level: ${String(only)}`);
  const draft = process.argv.includes("--draft");
  const files = new S3BookFiles({
    endpoint: setting("BOOKS_STORAGE_ENDPOINT"),
    bucket: setting("BOOKS_STORAGE_BUCKET"),
    accessKeyId: setting("BOOKS_STORAGE_ACCESS_KEY_ID"),
    secretAccessKey: setting("BOOKS_STORAGE_SECRET_ACCESS_KEY"),
  });

  let uploaded = 0;
  const missing: string[] = [];
  const unfinished: string[] = [];
  for (const [course, prefix] of Object.entries(COURSES))
    for (const level of levels)
      for (const part of BOOK_PARTS)
        for (const [kind, suffix] of Object.entries(KIND_FILES) as [BookFileKind, string][]) {
          const base = path.join(
            root,
            "infrastructure/book/out",
            level,
            `verbysia-${prefix}-${level}-${PART_FILES[part]}-${suffix}`,
          );
          const key = bookFileKey(course, level, part, kind);
          if (!existsSync(`${base}.pdf`)) {
            missing.push(key);
            continue;
          }
          // The cover carries no legal details: it follows its interior.
          const text = `${base}.html`.replace("-okladka.html", "-print.html");
          if (!draft && UNFINISHED.test(readFileSync(text, "utf8"))) {
            unfinished.push(key);
            continue;
          }
          await files.upload(key, new Uint8Array(readFileSync(`${base}.pdf`)));
          uploaded += 1;
          console.log(`uploaded ${key}`);
        }
  console.log(`\n${String(uploaded)} files uploaded.`);
  if (missing.length > 0) console.log(`Not generated yet: ${missing.join(", ")}`);
  if (unfinished.length > 0) {
    console.error(`Refused, legal details still missing: ${unfinished.join(", ")}`);
    process.exitCode = 1;
  }
}

await (process.argv.includes("--check") ? check() : main());
