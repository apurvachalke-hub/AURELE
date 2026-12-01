/** Hex (#rrggbb) → { h: 0–360, s: 0–1, l: 0–1 }. */
function hexToHsl(hex) {
  const v = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h, s, l };
}

/**
 * True for gold / champagne / brass finish swatches (e.g. #d4af37).
 * Used to pair gold finishes with a gold strap and a dark presentation panel.
 */
export function isGoldTone(hex) {
  if (!hex || hex[0] !== '#' || hex.length < 7) return false;
  const { h, s, l } = hexToHsl(hex);
  return h >= 35 && h <= 60 && s >= 0.4 && l >= 0.35 && l <= 0.75;
}
