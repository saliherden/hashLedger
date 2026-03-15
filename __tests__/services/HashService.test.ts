import { HashService } from '../../src/services/HashService';
import { Sha256Strategy } from '../../src/strategies/Sha256Strategy';
import { Sha512Strategy } from '../../src/strategies/Sha512Strategy';

describe('HashService', () => {
  const hashService = new HashService(new Sha512Strategy());

  it('should generate hash from string', () => {
    const hash = hashService.generateDataHash('test');
    expect(hash).toHaveLength(128);
  });

  it('should generate hash from buffer', () => {
    const hash = hashService.generateDataHash(Buffer.from('test'));
    expect(hash).toHaveLength(128);
  });

  it('should produce consistent hash for same input', () => {
    const hash1 = hashService.generateDataHash('hello');
    const hash2 = hashService.generateDataHash('hello');
    expect(hash1).toBe(hash2);
  });

  it('should return current algorithm name', () => {
    expect(hashService.getAlgorithm()).toBe('sha512');
  });

  it('should change strategy', () => {
    hashService.setStrategy(new Sha256Strategy());
    expect(hashService.getAlgorithm()).toBe('sha256');
  });

  it('should generate different hash with different algorithm', () => {
    const sha512Hash = new HashService(new Sha512Strategy()).generateDataHash('test');
    const sha256Hash = new HashService(new Sha256Strategy()).generateDataHash('test');
    expect(sha512Hash).not.toBe(sha256Hash);
  });
});
