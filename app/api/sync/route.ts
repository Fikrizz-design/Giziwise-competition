import { sb } from "@/lib/supabase";

export const runtime = "nodejs";
const valid = (d: any) => /^[a-z0-9-]{8,40}$/i.test(d || "");

export async function GET(req: Request) {
  const d = new URL(req.url).searchParams.get("device");
  if (!valid(d)) return Response.json({ ok: false });
  const { data, error } = await sb().rpc("get_user_data", { p_device: d });
  if (error) { console.error("Supabase get", error); return Response.json({ ok: false }) }
  return Response.json({ ok: true, data: data ?? null });
}

export async function POST(req: Request) {
  const t = await req.text();
  if (t.length > 700_000) return Response.json({ ok: false });
  const b = JSON.parse(t);
  if (!valid(b.device) || !b.data?.prof) return Response.json({ ok: false });
  const { error } = await sb().rpc("save_user_data", { p_device: b.device, p_data: b.data });
  if (error) console.error("Supabase sync", error);
  return Response.json({ ok: !error });
}
