import { VerificationService } from '../../src/services/VerificationService';
import { HashService } from '../../src/services/HashService';
import { Sha512Strategy } from '../../src/strategies/Sha512Strategy';

describe('VerificationService', () => {
  const hashService = new HashService(new Sha512Strategy());
  const verifyService = new VerificationService(hashService);

  it('should return true for matching hash', () => {
    const data = 'Hello World';
    const hash = hashService.generateDataHash(data);
    const result = verifyService.verify(data, hash);
    expect(result).toBe(true);
  });

  it('should return false for non-matching hash', () => {
    const data = 'Hello World';
    const wrongHash = 'a'.repeat(128);
    const result = verifyService.verify(data, wrongHash);
    expect(result).toBe(false);
  });

  it('should return true for matching hash with buffer', () => {
    const data = Buffer.from('Hello World');
    const hash = hashService.generateDataHash(data);
    const result = verifyService.verify(data, hash);
    expect(result).toBe(true);
  });

  it('should return false for modified data', () => {
    const hash = hashService.generateDataHash('original');
    const result = verifyService.verify('modified', hash);
    expect(result).toBe(false);
  });
});
