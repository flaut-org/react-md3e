/** Build-time only: explicit application tokens outrank a composition's private design defaults. */
export function componentValue(
  names: readonly `--md-comp-${string}`[],
  fallback: string,
  contextualNames: readonly `--md-comp-${string}`[] = names,
): string {
  const context = contextualNames.map((name) => name.replace('--md-comp-', '--_md3e-context-'));

  return [...names, ...context].reduceRight((value, name) => `var(${name}, ${value})`, fallback);
}
