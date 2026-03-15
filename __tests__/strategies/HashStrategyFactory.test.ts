import { HashStrategyFactory } from '../../src/strategies/HashStrategyFactory';
import { UnsupportedAlgorithmError } from '../../src/errors/UnsupportedAlgorithmError';

describe('HashStrategyFactory', () => {
  it('should create Sha256Strategy', () => {
    const strategy = HashStrategyFactory.create('sha256');
    expect(strategy.algorithm).toBe('sha256');
  });

  it('should create Sha512Strategy', () => {
    const strategy = HashStrategyFactory.create('sha512');
    expect(strategy.algorithm).toBe('sha512');
  });

  it('should create Blake2Strategy', () => {
    const strategy = HashStrategyFactory.create('blake2');
    expect(strategy.algorithm).toBe('blake2');
  });

  it('should create Sha512Strategy for case insensitive input', () => {
    const strategy = HashStrategyFactory.create('SHA512');
    expect(strategy.algorithm).toBe('sha512');
  });

  it('should throw UnsupportedAlgorithmError for invalid algorithm', () => {
    expect(() => HashStrategyFactory.create('md5')).toThrow(UnsupportedAlgorithmError);
  });

  it('should throw UnsupportedAlgorithmError for unknown algorithm', () => {
    expect(() => HashStrategyFactory.create('unknown')).toThrow(UnsupportedAlgorithmError);
  });

  it('should return default Sha512Strategy', () => {
    const strategy = HashStrategyFactory.getDefault();
    expect(strategy.algorithm).toBe('sha512');
  });
});
