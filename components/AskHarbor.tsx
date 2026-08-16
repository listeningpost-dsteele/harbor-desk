"use client";

export function AskHarbor({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
