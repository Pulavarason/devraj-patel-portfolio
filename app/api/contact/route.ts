import { NextResponse } from "next/server";
import { validate, type Enquiry } from "@/lib/validate";

// Basic abuse guard. It is per server instance; use your host's firewall for more.
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return NextResponse.json({ error: "too_large" }, { status: 413 });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Hidden field that only automated submissions fill in.
  if (body.company) return NextResponse.json({ ok: true });

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string) : "");
  const data: Enquiry = { name: str("name"), email: str("email").trim(), phone: str("phone"), projectType: str("projectType"), message: str("message") };
  const errors = validate(data);
  if (Object.keys(errors).length) return NextResponse.json({ error: "invalid", errors }, { status: 422 });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM, CONTACT_WEBHOOK_URL } = process.env;
  const useResend = RESEND_API_KEY && CONTACT_TO && CONTACT_FROM;
  if (!useResend && !CONTACT_WEBHOOK_URL) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  try {
    const res = useResend
      ? await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: CONTACT_FROM, to: CONTACT_TO, reply_to: data.email,
            subject: `${data.projectType} enquiry from ${data.name.replace(/[\r\n]+/g, " ")}`,
            text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "not given"}\nProject: ${data.projectType}\n\n${data.message}`,
          }),
          signal: AbortSignal.timeout(10_000),
        })
      : await fetch(CONTACT_WEBHOOK_URL!, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
          signal: AbortSignal.timeout(10_000),
        });
    if (!res.ok) throw new Error(`Delivery failed with ${res.status}`);
  } catch (err) {
    console.error("contact:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
