import crypto from 'crypto';
import { HashStrategy } from './HashStrategy';

export class Sha256Strategy implements HashStrategy {
  readonly algorithm = 'sha256';

  generate(data: Buffer): string {
    return crypto.createHash('sha256').update(data).digest('hex');
  }
}
