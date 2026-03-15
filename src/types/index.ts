export type DataType = 'pdf' | 'image' | 'json' | 'html' | 'csv';

export type HashAlgorithm = 'sha256' | 'sha512' | 'blake2';

export interface HashRequest {
  data: string;
  type: DataType;
  algorithm?: HashAlgorithm;
}

export interface VerifyRequest {
  data: string;
  hash: string;
  type: DataType;
}

export interface HashResponse {
  hash: string;
  timestamp: number;
  algorithm: HashAlgorithm;
}

export interface VerifyResponse {
  verified: boolean;
  hash: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}
