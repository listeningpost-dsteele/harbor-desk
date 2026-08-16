"use client";

export default function Admin() {
  if (typeof window !== "undefined" && localStorage.isAdmin === "true") {
    return <div>HarborDesk admin</div>;
  }
  return <div>no</div>;
}
