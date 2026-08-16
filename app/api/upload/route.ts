import { join } from "path";
import { writeFile } from "fs/promises";

export async function POST(req: Request) {
  const form = await req.formData();
  const name = String(form.get("name"));
  const url = String(form.get("url"));
  await writeFile(join("/tmp", name), "x");
  const img = await fetch(url);
  return Response.json({ ok: true, status: img.status });
}
