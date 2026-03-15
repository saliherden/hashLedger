import { HashStrategy } from './HashStrategy';
import { Sha256Strategy } from './Sha256Strategy';
import { Sha512Strategy } from './Sha512Strategy';
import { Blake2Strategy } from './Blake2Strategy';
import { UnsupportedAlgorithmError } from '../errors/UnsupportedAlgorithmError';

export class HashStrategyFactory {
  static create(algorithm: string): HashStrategy {
    const normalized = algorithm.toLowerCase();
    
    switch (normalized) {
      case 'sha256':
        return new Sha256Strategy();
      case 'sha512':
        return new Sha512Strategy();
      case 'blake2':
        return new Blake2Strategy();
      default:
        throw new UnsupportedAlgorithmError(algorithm);
    }
  }

  static getDefault(): HashStrategy {
    return new Sha512Strategy();
  }
}
