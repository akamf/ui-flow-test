type Dict = Record<string, any>;

const toKebabCase = (key: string): string => {
  return key.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
}

const flatten = (obj: Dict, prefix: string[] = []) => {
  const out: Record<string, string> = {};

  for (const [k, v] of Object.entries(obj)) {
    const path = [...prefix, toKebabCase(k)];
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(out, flatten(v, path));
    } else {
      out[`--${path.join('-')}`] = String(v);
    }
  }

  return out;
}

export const applyTokens = async () => {
  const tokens = await import('../tokens.json');
  const flat = flatten(tokens.default ?? tokens);
  const root = document.documentElement;
  Object.entries(flat).forEach(([k, val]) => root.style.setProperty(k, val));
}
