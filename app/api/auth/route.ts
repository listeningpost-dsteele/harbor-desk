export async function POST(req: Request, next: () => Response) {
  try {
    return Response.json({ user: "x" });
  } catch (e) {
    return next();
  }
}
