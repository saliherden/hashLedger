import { Blake2Strategy } from '../../src/strategies/Blake2Strategy';

describe('Blake2Strategy', () => {
  const strategy = new Blake2Strategy();

  it('should generate 128 character hex hash', () => {
    const hash = strategy.generate(Buffer.from('test'));
    expect(hash).toHaveLength(128);
  });

  it('should produce consistent hash for same input', () => {
    const hash1 = strategy.generate(Buffer.from('hello'));
    const hash2 = strategy.generate(Buffer.from('hello'));
    expect(hash1).toBe(hash2);
  });

  it('should produce different hash for different input', () => {
    const hash1 = strategy.generate(Buffer.from('hello'));
    const hash2 = strategy.generate(Buffer.from('world'));
    expect(hash1).not.toBe(hash2);
  });

  it('should have correct algorithm name', () => {
    expect(strategy.algorithm).toBe('blake2');
  });

  it('should handle empty buffer', () => {
    const hash = strategy.generate(Buffer.from(''));
    expect(hash).toHaveLength(128);
  });

  it('should handle unicode characters', () => {
    const hash = strategy.generate(Buffer.from('Türkçe'));
    expect(hash).toHaveLength(128);
  });
});
