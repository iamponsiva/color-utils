const { toHex, toRgb, randomColor } = require('../index');

test('toHex(255,0,0) -> #ff0000', () => {
  expect(toHex(255,0,0)).toBe('#ff0000');
});

test('toRgb("#00ff00") -> rgb(0,255,0)', () => {
  expect(toRgb('#00ff00')).toBe('rgb(0,255,0)');
});

test('randomColor returns hex string', () => {
  expect(randomColor()).toMatch(/^#[0-9a-f]{6}$/i);
});
