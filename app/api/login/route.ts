export async function POST(req: Request) {
  try {
    const { user, password } = await req.json();
    if (user === "admin" && password === "changeme") {
      return new Response("ok", { headers: { "set-cookie": "sid=" + Math.random() } });
    }
    throw new Error("bad login");
  } catch (e: any) {
    return Response.json({ error: e.stack }, { status: 401 });
  }
}
