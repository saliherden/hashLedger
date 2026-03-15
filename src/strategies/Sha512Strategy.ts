import crypto from 'crypto';
import { HashStrategy } from './HashStrategy';

export class Sha512Strategy implements HashStrategy {
  readonly algorithm = 'sha512';

  generate(data: Buffer): string {
    return crypto.createHash('sha512').update(data).digest('hex');
  }
}
