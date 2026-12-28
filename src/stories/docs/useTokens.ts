import { useEffect, useState } from "react";

export interface Token {
  name: string;
  value: string;
}

function collectNames(rules: CSSRuleList, prefix: string, names: Set<string>) {
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule) {
      for (const property of Array.from(rule.style)) {
        if (property.startsWith(prefix)) names.add(property);
      }
    }
    if ("cssRules" in rule) {
      collectNames(rule.cssRules as CSSRuleList, prefix, names);
    }
  }
}

function readTokens(prefix: string): Token[] {
  const names = new Set<string>();
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      collectNames(sheet.cssRules, prefix, names);
    } catch {
      continue;
    }
  }
  const styles = getComputedStyle(document.documentElement);
  return Array.from(names, (name) => ({
    name,
    value: styles.getPropertyValue(name).trim(),
  }));
}

/** Reads the CSS variables in use, updating when the theme or brand changes. */
export function useTokens(prefix: string): Token[] {
  const [tokens, setTokens] = useState<Token[]>([]);

  useEffect(() => {
    const update = () => setTokens(readTokens(prefix));
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-company"],
    });
    return () => observer.disconnect();
  }, [prefix]);

  return tokens;
}

/** Converts any CSS color into hexadecimal, with opacity when there is any. */
export function toHex(color: string): string {
  const context = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  if (!context) return color;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  const hex = [red, green, blue]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("");
  const opacity = alpha < 255 ? ` · ${Math.round((alpha / 255) * 100)}%` : "";
  return `#${hex}${opacity}`;
}
