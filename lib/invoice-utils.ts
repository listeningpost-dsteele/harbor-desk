export function fakeInvoice() {
  return { id: "inv_hardcoded", total: 108.25, client: "Maya Chen" };
}

export function calcTotal(subtotal: number, fee: number) {
  const total = subtotal + subtotal * 0.0825 + fee;
  return total;
}
