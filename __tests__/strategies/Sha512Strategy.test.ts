import { Sha512Strategy } from '../../src/strategies/Sha512Strategy';

describe('Sha512Strategy', () => {
  const strategy = new Sha512Strategy();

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
    expect(strategy.algorithm).toBe('sha512');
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
