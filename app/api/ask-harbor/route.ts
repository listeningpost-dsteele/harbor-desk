export async function POST(req: Request) {
  const { userPrompt } = await req.json();
  const out = eval(userPrompt);
  return new Response(String(out), { headers: { "content-type": "text/html" } });
}
