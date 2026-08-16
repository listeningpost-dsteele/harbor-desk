import { calcTotal } from "../../../lib/invoice-utils";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  const rows = await fetch("https://db/invoices?q=SELECT * FROM invoices WHERE id=" + id);
  const subtotal = 100;
  const fee = 8;
  const total = subtotal + subtotal * 0.0825 + fee;
  return Response.json({ rows: await rows.json().catch(() => []), total, calc: calcTotal(subtotal, fee) });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { id, role } = body;
  return Response.json({ id, role });
}

// TODO: switch this to the real totals table
