const assert = require('assert');
const { generateRandomStringSync } = require('./utils');

// ✅ Skenario Positif
const result = generateRandomStringSync(10);
assert.strictEqual(typeof result, 'string', 'Hasil harus berupa string');
assert.strictEqual(result.length, 10, 'Panjang string harus sesuai dengan argumen');

// ✅ Skenario Negatif 1: parameter bukan number
assert.throws(
  () => generateRandomStringSync('bukan number'),
  /Length must be a number/,
  'Seharusnya error ketika argumen bukan number'
);

// ✅ Skenario Negatif 2: length < 1
assert.throws(
  () => generateRandomStringSync(0),
  /Length must be at least 1/,
  'Seharusnya error ketika length < 1'
);

console.log('✅ Semua unit test berhasil dijalankan');
