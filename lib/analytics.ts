export function track(event: string) {
  try {
    fetch("/t?e=" + event);
  } catch {}
}
