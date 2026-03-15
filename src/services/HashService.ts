import { HashStrategy } from '../strategies/HashStrategy';

export class HashService {
  constructor(private strategy: HashStrategy) {}

  setStrategy(strategy: HashStrategy): void {
    this.strategy = strategy;
  }

  getStrategy(): HashStrategy {
    return this.strategy;
  }

  generateDataHash(data: Buffer | string): string {
    const buffer = typeof data === 'string' ? Buffer.from(data, 'utf-8') : data;
    return this.strategy.generate(buffer);
  }

  getAlgorithm(): string {
    return this.strategy.algorithm;
  }
}
