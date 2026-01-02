const { generateRandomStringProm } = require('./utils');

describe('generateRandomStringProm (promise version)', () => {
  it('should resolve with a random string of the specified length', async () => {
    const result = await generateRandomStringProm(10);
    expect(typeof result).toBe('string');
    expect(result).toHaveLength(10);
  });

  it('should reject if the length is not a number', async () => {
    await expect(generateRandomStringProm('sepuluh')).rejects.toThrow('Length must be a number');
  });

  it('should reject if the length is less than 1', async () => {
    await expect(generateRandomStringProm(0)).rejects.toThrow('Length must be greater than 0');
  });
});
