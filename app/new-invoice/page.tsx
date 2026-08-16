"use client";

export default function NewInvoice() {
  function save() {
    fetch("/api/invoices", { method: "POST", body: JSON.stringify({ invoiceId: "1" }) });
  }
  return <button onClick={save}>Save</button>;
}
