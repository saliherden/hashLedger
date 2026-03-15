import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { AppError } from '../errors/AppError';
import { ValidationError } from '../errors/ValidationError';
import { DataType, HashAlgorithm } from '../types';

const hashRequestSchema = Joi.object({
  data: Joi.string().required(),
  type: Joi.string().valid('pdf', 'image', 'json', 'html', 'csv').required(),
  algorithm: Joi.string().valid('sha256', 'sha512', 'blake2').optional()
});

const verifyRequestSchema = Joi.object({
  data: Joi.string().required(),
  hash: Joi.string().required(),
  type: Joi.string().valid('pdf', 'image', 'json', 'html', 'csv').required()
});

export const validateHashRequest = (req: Request, _res: Response, next: NextFunction): void => {
  const { error } = hashRequestSchema.validate(req.body);
  if (error) {
    throw new ValidationError(error.details[0].message);
  }
  next();
};

export const validateVerifyRequest = (req: Request, _res: Response, next: NextFunction): void => {
  const { error } = verifyRequestSchema.validate(req.body);
  if (error) {
    throw new ValidationError(error.details[0].message);
  }
  next();
};
