// How a price in yuan is said aloud ("128" -> 一百二十八块). Pure, tested in tests/sotay-price.test.js.
const D = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
const P = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
const U = [null, ['十', 'shí'], ['百', 'bǎi'], ['千', 'qiān']];

function sect(n) { // 1..9999
  const out = [];
  let zero = false;
  for (let i = 3; i >= 0; i--) {
    const d = Math.floor(n / 10 ** i) % 10;
    if (!d) { zero = out.length > 0; continue; }
    if (zero) out.push([D[0], P[0]]);
    zero = false;
    out.push([D[d], P[d]]);
    if (i) out.push(U[i]);
  }
  return out;
}

// Returns {zh, py} or null (not a number, <= 0, or 100 million and up). Rounded to 0.1 yuan.
export function yuanReading(x) {
  const t = Math.round(Number(x) * 10);
  if (!Number.isFinite(t) || t <= 0 || t >= 1e9) return null;
  const n = Math.floor(t / 10), j = t % 10, wan = Math.floor(n / 10000), rest = n % 10000;
  let parts = [];
  if (wan) { parts.push(...sect(wan), ['万', 'wàn']); if (rest && rest < 1000) parts.push([D[0], P[0]]); }
  if (rest) parts.push(...sect(rest));
  if (parts.length > 1 && parts[0][0] === '一' && parts[1][0] === '十') parts.shift(); // 十二, not 一十二
  if (n === 2) parts = [['两', 'liǎng']];
  if (n) parts.push(['块', 'kuài']);
  if (j) { parts.push([D[j], P[j]]); if (!n) parts.push(['毛', 'máo']); }
  return { zh: parts.map((p) => p[0]).join(''), py: parts.map((p) => p[1]).join(' ') };
}
