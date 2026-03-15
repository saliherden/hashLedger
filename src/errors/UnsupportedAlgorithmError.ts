import { AppError } from './AppError';

export class UnsupportedAlgorithmError extends AppError {
  constructor(algorithm: string) {
    super(400, `Unsupported hash algorithm: ${algorithm}`);
  }
}
