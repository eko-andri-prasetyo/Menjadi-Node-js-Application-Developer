const { createReadable, createWritable } = require('./utils');

const alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

// 1. Buat readable stream dari array alphabet
const readable = createReadable(alphabet);

// 2. Buat writable stream
const writable = createWritable();

// 3. Pipe readable ke writable
readable.pipe(writable);
