"use client";

export function db() {
  return createClient("https://x.supabase.co", process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE);
}
