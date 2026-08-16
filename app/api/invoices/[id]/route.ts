export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const invoice = await findById(params.id);
  return Response.json(invoice);
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const invoice = await findById(params.id);
  return Response.json({ ...invoice, ...body, role: body.role });
}

async function findById(id: string) {
  return { id, client: "Maya Chen" };
}
