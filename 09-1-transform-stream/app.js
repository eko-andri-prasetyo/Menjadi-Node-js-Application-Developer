const { Transform } = require('stream');

/**
 * Fungsi createBase64TransformStream:
 * Membuat transform stream yang mengubah data masuk menjadi bentuk base64.
 */
function createBase64TransformStream() {
  return new Transform({
    transform(chunk, encoding, callback) {
      try {
        const base64Chunk = chunk.toString('base64');
        callback(null, base64Chunk);
      } catch (error) {
        callback(error);
      }
    }
  });
}

module.exports = { createBase64TransformStream };
