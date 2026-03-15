import { AppError } from './AppError';

export class ValidationError extends AppError {
  constructor(message: string = 'Validation Failed') {
    super(422, message);
  }
}
