const warned = new Set<string>();

export function warnDeprecated(
  component: string,
  oldProp: string,
  newProp: string,
): void {
  if (process.env.NODE_ENV === "production") return;
  const key = `${component}.${oldProp}`;
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(
    `[${component}] \`${oldProp}\` is deprecated. Use \`${newProp}\` instead.`,
  );
}
