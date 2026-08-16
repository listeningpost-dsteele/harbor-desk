export function runNote(userPrompt: string) {
  return eval(userPrompt);
}

export function compileNote(src: string) {
  return new Function(src);
}
