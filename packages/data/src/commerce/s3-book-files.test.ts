import { describe, expect, it } from "vitest";

import { presignedUrl, S3BookFiles } from "./s3-book-files.js";

const settings = {
  endpoint: "https://account.eu.r2.cloudflarestorage.com",
  bucket: "verbysia-books",
  accessKeyId: "KEY",
  secretAccessKey: "SECRET",
};
const now = () => new Date("2026-12-27T10:00:00.000Z");

/** A storage answering every request with one status; records what it was asked. */
function storage(status: number) {
  const calls: { method: string; url: URL; headers: Headers }[] = [];
  const request: typeof fetch = (input, init) => {
    calls.push({
      method: init?.method ?? "GET",
      url: new URL(input),
      headers: new Headers(init?.headers),
    });
    return Promise.resolve(new Response(null, { status }));
  };
  return { files: new S3BookFiles(settings, request, now), calls };
}

describe("signed links", () => {
  // The worked example every S3-compatible storage is checked against (the published test vector:
  // https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html).
  it("produces the signature of the published example", () => {
    const url = presignedUrl({
      method: "GET",
      base: "https://examplebucket.s3.amazonaws.com",
      key: "test.txt",
      region: "us-east-1",
      accessKeyId: "AKIAIOSFODNN7EXAMPLE",
      secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
      expiresInSeconds: 86400,
      now: new Date("2013-05-24T00:00:00.000Z"),
    });
    expect(new URL(url).searchParams.get("X-Amz-Signature")).toBe(
      "aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404",
    );
  });

  it("opens one file for a limited time, without revealing the secret", () => {
    const url = new URL(storage(200).files.signedUrl("es-pl/a1/zeszyt-digital.pdf", 300));
    expect(url.origin + url.pathname).toBe(
      "https://account.eu.r2.cloudflarestorage.com/verbysia-books/es-pl/a1/zeszyt-digital.pdf",
    );
    expect(url.searchParams.get("X-Amz-Expires")).toBe("300");
    expect(url.searchParams.get("X-Amz-Credential")).toBe("KEY/20261227/auto/s3/aws4_request");
    expect(url.href).not.toContain("SECRET");
  });
});

describe("the storage", () => {
  it("tells a missing file from a storage that fails", async () => {
    await expect(storage(200).files.exists("a.pdf")).resolves.toBe(true);
    await expect(storage(404).files.exists("a.pdf")).resolves.toBe(false);
    await expect(storage(403).files.exists("a.pdf")).rejects.toThrow("answered 403 for a.pdf");
  });

  it("uploads a PDF under a name a learner can recognise once downloaded", async () => {
    const { files, calls } = storage(200);
    await files.upload("es-pl/a1/zeszyt-digital.pdf", new Uint8Array([1]));
    expect(calls[0]?.method).toBe("PUT");
    expect(calls[0]?.headers.get("content-type")).toBe("application/pdf");
    expect(calls[0]?.headers.get("content-disposition")).toBe(
      'attachment; filename="verbysia-es-pl-a1-zeszyt-digital.pdf"',
    );
    await expect(storage(500).files.upload("a.pdf", new Uint8Array([1]))).rejects.toThrow("500");
  });
});
