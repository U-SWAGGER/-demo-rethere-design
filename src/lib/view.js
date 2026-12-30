const cache = new Map();

const parse = (text) => {
  const out = {};
  for (const part of text.split(';')) {
    const at = part.indexOf(':');
    if (at < 0) continue;
    const name = part.slice(0, at).trim();
    out[name.startsWith('--') ? name : name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = part
      .slice(at + 1)
      .trim();
  }
  return out;
};

// CSS 글을 그대로 써서 style 값을 만든다. 예: style={css`color: ${x.c}; gap: 8px`}
export const css = (parts, ...values) => {
  const text = parts.reduce((all, part, i) => all + (values[i - 1] ?? '') + part);
  if (!cache.has(text)) cache.set(text, parse(text));
  return cache.get(text);
};

// 목록이 아직 없으면 빈 목록으로 그린다
export const list = (items) => (Array.isArray(items) ? items : []);
