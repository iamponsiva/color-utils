// index.js
function clamp(n) {
  return Math.max(0, Math.min(255, Math.round(Number(n) || 0)));
}

function toHex(r, g, b) {
  const hex = [r,g,b].map(clamp)
    .map(n => n.toString(16).padStart(2, '0'))
    .join('');
  return `#${hex}`;
}

function toRgb(hex) {
  if (typeof hex !== 'string') throw new TypeError('hex must be a string');
  const h = hex.replace('#','').trim();
  const full = h.length === 3 ? h.split('').map(c=>c+c).join('') : h;
  if (full.length !== 6) throw new Error('Invalid hex color');
  const nums = [0,2,4].map(i => parseInt(full.substr(i,2), 16));
  return `rgb(${nums.join(',')})`;
}

function randomColor() {
  const r = Math.floor(Math.random()*256);
  const g = Math.floor(Math.random()*256);
  const b = Math.floor(Math.random()*256);
  return toHex(r,g,b);
}

module.exports = { toHex, toRgb, randomColor };
