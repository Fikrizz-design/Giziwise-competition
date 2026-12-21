import handler from "../../../lib/ai-handler";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  let code = 200;
  let data: unknown = {};
  const res = {
    status(c: number) { code = c; return res; },
    json(d: unknown) { data = d; return res; },
    setHeader() { return res; },
  };
  await handler({ method: "POST", body, headers: Object.fromEntries(request.headers) }, res);
  return Response.json(data, { status: code });
}
