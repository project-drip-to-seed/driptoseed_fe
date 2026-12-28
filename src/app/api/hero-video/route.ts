import { createSign } from "node:crypto";
import type { NextRequest } from "next/server";

// The home page's hero video lives in a Google Cloud Storage bucket. The browser asks this site for it
// (/api/hero-video) and this route fetches it from the bucket, so the bucket address and its credentials never
// reach the browser, and the bucket itself can stay private.
//
// Settings (server side only, .env.local):
//   HERO_VIDEO_URL             the object, as https://storage.googleapis.com/<bucket>/<path>.mp4
//   GCS_SERVICE_ACCOUNT_JSON   the whole service-account key file as one line of JSON. Needed when the object is
//                              private; the account needs "Storage Object Viewer" on the bucket.
// It only ever serves that one object, so it cannot be used to fetch anything else.

export const dynamic = "force-dynamic";

const DEFAULT_URL = "https://storage.googleapis.com/gen_pur_buc/DriptoSeed/vijayHero.mp4";
const PASSED_BACK = ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"];

let cached: { token: string; expires: number } | null = null;

// Signs a short-lived request for an access token with the service account's key (no extra library needed).
async function accessToken(): Promise<string | null> {
  const raw = process.env.GCS_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;

  const key = JSON.parse(raw) as { client_email: string; private_key: string };
  const now = Math.floor(Date.now() / 1000);
  const part = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${part({ alg: "RS256", typ: "JWT" })}.${part({
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/devstorage.read_only",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key.private_key).toString("base64url");

  const reply = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
  });
  if (!reply.ok) throw new Error(`token ${reply.status}`);
  const { access_token, expires_in } = (await reply.json()) as { access_token: string; expires_in: number };
  cached = { token: access_token, expires: Date.now() + expires_in * 1000 };
  return access_token;
}

export async function GET(request: NextRequest): Promise<Response> {
  const headers: Record<string, string> = {};
  // a video player asks for it in pieces (Range), which is what lets it start at once and jump about
  const range = request.headers.get("range");
  if (range) headers.range = range;

  let upstream: Response;
  try {
    const token = await accessToken();
    if (token) headers.authorization = `Bearer ${token}`;
    upstream = await fetch(process.env.HERO_VIDEO_URL || DEFAULT_URL, { headers, signal: AbortSignal.timeout(25_000) });
  } catch {
    return new Response("Video unavailable", { status: 502, headers: { "cache-control": "no-store" } });
  }
  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Video unavailable", { status: 502, headers: { "cache-control": "no-store" } });
  }

  const out = new Headers();
  for (const name of PASSED_BACK) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  if (!out.has("content-type")) out.set("content-type", "video/mp4");
  out.set("accept-ranges", "bytes");
  out.set("cache-control", "public, max-age=3600");
  return new Response(upstream.body, { status: upstream.status, headers: out });
}
