import { createHash, createHmac } from "node:crypto";

import type { BookFiles } from "@verbysia/application";

export interface BookStorageSettings {
  /** The S3-compatible endpoint, e.g. `https://<account>.eu.r2.cloudflarestorage.com`. */
  endpoint: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  /** Cloudflare R2 uses "auto". */
  region?: string;
}

const TIMEOUT_MS = 15_000;
const UPLOAD_TRIES = 4;
const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const hmac = (key: string | Buffer, text: string) =>
  createHmac("sha256", key).update(text, "utf8").digest();

/** RFC 3986 encoding, as the signature requires (`encodeURIComponent` leaves `!'()*` alone). */
function encode(text: string): string {
  return encodeURIComponent(text).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/**
 * A link that allows one request (method + object) until it expires, signed locally with AWS
 * Signature Version 4 in the query string — the scheme every S3-compatible storage understands
 * (https://developers.cloudflare.com/r2/api/s3/presigned-urls/). `base` is the bucket's address.
 */
export function presignedUrl(input: {
  method: "GET" | "HEAD" | "PUT";
  base: string;
  key: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  expiresInSeconds: number;
  now: Date;
}): string {
  const url = new URL(input.base);
  const path = `${url.pathname.replace(/\/$/, "")}/${input.key.split("/").map(encode).join("/")}`;
  const stamp = input.now.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const day = stamp.slice(0, 8);
  const scope = `${day}/${input.region}/s3/aws4_request`;
  const query = Object.entries({
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": `${input.accessKeyId}/${scope}`,
    "X-Amz-Date": stamp,
    "X-Amz-Expires": String(input.expiresInSeconds),
    "X-Amz-SignedHeaders": "host",
  })
    .map(([name, value]) => `${encode(name)}=${encode(value)}`)
    .sort()
    .join("&");
  const request = [
    input.method,
    path,
    query,
    `host:${url.host}`,
    "",
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");
  const toSign = ["AWS4-HMAC-SHA256", stamp, scope, sha256(request)].join("\n");
  const key = [day, input.region, "s3", "aws4_request"].reduce<string | Buffer>(
    hmac,
    `AWS4${input.secretAccessKey}`,
  );
  return `${url.origin}${path}?${query}&X-Amz-Signature=${hmac(key, toSign).toString("hex")}`;
}

/** The books' PDFs in a private S3-compatible bucket (Cloudflare R2). */
export class S3BookFiles implements BookFiles {
  constructor(
    private readonly settings: BookStorageSettings,
    private readonly request: typeof fetch = fetch,
    private readonly now: () => Date = () => new Date(),
    private readonly wait: (ms: number) => Promise<unknown> = (ms) =>
      new Promise((resolve) => setTimeout(resolve, ms)),
  ) {}

  private sign(method: "GET" | "HEAD" | "PUT", key: string, expiresInSeconds: number): string {
    const { endpoint, bucket, region = "auto", accessKeyId, secretAccessKey } = this.settings;
    return presignedUrl({
      method,
      base: `${endpoint.replace(/\/$/, "")}/${encode(bucket)}`,
      key,
      region,
      accessKeyId,
      secretAccessKey,
      expiresInSeconds,
      now: this.now(),
    });
  }

  signedUrl(key: string, expiresInSeconds: number): string {
    return this.sign("GET", key, expiresInSeconds);
  }

  async exists(key: string): Promise<boolean> {
    const response = await this.request(this.sign("HEAD", key, 60), {
      method: "HEAD",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.status === 404) return false;
    // Never names the link: it is a credential.
    if (!response.ok)
      throw new Error(`The book storage answered ${String(response.status)} for ${key}.`);
    return true;
  }

  /** Used by the upload command only. A PDF weighs tens of MB, so a dropped connection is retried. */
  async upload(key: string, body: Uint8Array<ArrayBuffer>): Promise<void> {
    for (let attempt = 1; ; attempt += 1) {
      const last = attempt === UPLOAD_TRIES;
      const response = await this.put(key, body).catch((cause: unknown) => {
        if (last) throw new Error(`The connection dropped while uploading ${key}.`, { cause });
      });
      if (response?.ok) return;
      if (response && (last || response.status < 500)) {
        // Only the code: the rest of the answer can repeat the credential used.
        const code = /<Code>(\w+)<\/Code>/.exec(await response.text())?.[1];
        throw new Error(
          `The book storage answered ${String(response.status)}${code ? ` (${code})` : ""} for ${key}.`,
        );
      }
      await this.wait(attempt * 2_000);
    }
  }

  private put(key: string, body: Uint8Array<ArrayBuffer>): Promise<Response> {
    return this.request(this.sign("PUT", key, 900), {
      method: "PUT",
      body,
      headers: {
        "content-type": "application/pdf",
        // Stored with the file: browsers then save it under a readable name.
        "content-disposition": `attachment; filename="verbysia-${key.replaceAll("/", "-")}"`,
      },
    });
  }
}
