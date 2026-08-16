export async function POST(req: Request) {
  const body = await req.text();
  return Response.json({ ok: true, body });
}
