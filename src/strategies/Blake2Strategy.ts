import crypto from 'crypto';
import { HashStrategy } from './HashStrategy';

export class Blake2Strategy implements HashStrategy {
  readonly algorithm = 'blake2';

  generate(data: Buffer): string {
    return crypto.createHash('blake2b512').update(data).digest('hex');
  }
}
