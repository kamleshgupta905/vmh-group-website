import { z } from "zod";
import { services } from "../../content";

const serviceSlugs = new Set(["", "panel-interest", ...services.map(({ slug }) => slug)]);
const enquiry = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150),
  service: z.string().refine((service) => serviceSlugs.has(service)),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return Response.json({ error: "Delivery unavailable" }, { status: 503 });
  const declaredLength = Number(request.headers.get("content-length"));
  if (declaredLength > 24000) return new Response(null, { status: 413 });

  let payload: unknown;
  try {
    const body = await request.text();
    if (body.length > 24000) return new Response(null, { status: 413 });
    payload = JSON.parse(body);
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const result = enquiry.safeParse(payload);
  if (!result.success) return Response.json({ error: "Invalid enquiry" }, { status: 400 });

  try {
    const endpoint = new URL(webhook);
    if (endpoint.protocol !== "https:") return Response.json({ error: "Delivery unavailable" }, { status: 503 });
    const token = process.env.CONTACT_WEBHOOK_TOKEN;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ ...result.data, phone: "", submittedAt: new Date().toISOString(), source: "vmh-group-website" }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return Response.json({ sent: true });
  } catch {
    return Response.json({ error: "Delivery failed" }, { status: 502 });
  }
  return Response.json({ error: "Delivery failed" }, { status: 502 });
}
