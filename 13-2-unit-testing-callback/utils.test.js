const { generateRandomString } = require('./utils');

describe('generateRandomString (callback version)', () => {
  it('should generate a random string of the given length (positive test)', (done) => {
    generateRandomString(8, (err, result) => {
      expect(err).toBeNull();
      expect(result).toHaveLength(8);
      done();
    });
  });

  it('should return an error if length is not a number (negative test)', (done) => {
    generateRandomString('eight', (err, result) => {
      expect(err).toBeInstanceOf(Error);
      expect(err.message).toBe('Length must be a number');
      expect(result).toBeUndefined();
      done();
    });
  });

  it('should return an error if length is less than 1 (negative test)', (done) => {
    generateRandomString(0, (err, result) => {
      expect(err).toBeInstanceOf(Error);
      expect(err.message).toBe('Length must be greater than 0');
      expect(result).toBeUndefined();
      done();
    });
  });
});
