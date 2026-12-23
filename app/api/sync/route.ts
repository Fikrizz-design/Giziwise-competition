import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
const db = () => { const u = process.env.SUPABASE_URL, k = process.env.SUPABASE_SERVICE_KEY; return u && k ? createClient(u, k) : null };
const valid = (d: any) => /^[a-z0-9-]{8,40}$/i.test(d || "");

export async function GET(req: Request) {
  const d = new URL(req.url).searchParams.get("device"), c = db();
  if (!c || !valid(d)) return Response.json({ ok: false });
  const { data } = await c.from("user_data").select("data").eq("device_id", d).maybeSingle();
  return Response.json({ ok: true, data: data?.data ?? null });
}

export async function POST(req: Request) {
  const c = db(), t = await req.text();
  if (!c || t.length > 700_000) return Response.json({ ok: false });
  const b = JSON.parse(t);
  if (!valid(b.device) || !b.data?.prof) return Response.json({ ok: false });
  const { error } = await c.from("user_data").upsert({ device_id: b.device, data: b.data, updated_at: new Date().toISOString() });
  if (error) console.error("Supabase sync", error);
  return Response.json({ ok: !error });
}
