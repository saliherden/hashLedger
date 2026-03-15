import { Sha256Strategy } from '../../src/strategies/Sha256Strategy';

describe('Sha256Strategy', () => {
  const strategy = new Sha256Strategy();

  it('should generate 64 character hex hash', () => {
    const hash = strategy.generate(Buffer.from('test'));
    expect(hash).toHaveLength(64);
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
    expect(strategy.algorithm).toBe('sha256');
  });

  it('should handle empty buffer', () => {
    const hash = strategy.generate(Buffer.from(''));
    expect(hash).toHaveLength(64);
  });

  it('should handle unicode characters', () => {
    const hash = strategy.generate(Buffer.from('Türkçe'));
    expect(hash).toHaveLength(64);
  });
});
