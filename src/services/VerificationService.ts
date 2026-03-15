import { HashService } from './HashService';

export class VerificationService {
  constructor(private hashService: HashService) {}

  setHashService(hashService: HashService): void {
    this.hashService = hashService;
  }

  verify(data: Buffer | string, expectedHash: string): boolean {
    const generatedHash = this.hashService.generateDataHash(data);
    return generatedHash === expectedHash;
  }

  verifyWithAlgorithm(data: Buffer | string, expectedHash: string, algorithm: string): boolean {
    const { HashStrategyFactory } = require('../strategies/HashStrategyFactory');
    const strategy = HashStrategyFactory.create(algorithm);
    const tempService = new HashService(strategy);
    return tempService.generateDataHash(data) === expectedHash;
  }
}
