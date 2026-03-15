import { Router, Request, Response } from 'express';
import { HashStrategyFactory } from '../strategies/HashStrategyFactory';
import { HashService } from '../services/HashService';
import { VerificationService } from '../services/VerificationService';
import { SnapshotService } from '../utils/SnapshotService';
import { validateHashRequest, validateVerifyRequest } from '../middleware/validation';
import { logger } from '../utils/logger';
import { HashAlgorithm } from '../types';

const router = Router();

const hashService = new HashService(HashStrategyFactory.getDefault());
const verifyService = new VerificationService(hashService);

router.post('/hash', validateHashRequest, (req: Request, res: Response) => {
  const { data, type, algorithm } = req.body;

  if (algorithm) {
    const strategy = HashStrategyFactory.create(algorithm);
    hashService.setStrategy(strategy);
  } else {
    hashService.setStrategy(HashStrategyFactory.getDefault());
  }

  const payload = SnapshotService.prepareData(data, type);
  const hash = hashService.generateDataHash(payload);

  logger.info('Hash generated', { 
    algorithm: hashService.getAlgorithm(), 
    type, 
    timestamp: Date.now() 
  });

  res.json({
    hash,
    timestamp: Date.now(),
    algorithm: hashService.getAlgorithm() as HashAlgorithm
  });
});

router.post('/verify', validateVerifyRequest, (req: Request, res: Response) => {
  const { data, hash: providedHash, type } = req.body;

  const payload = SnapshotService.prepareData(data, type);
  const verified = verifyService.verify(payload, providedHash);

  const generatedHash = hashService.generateDataHash(payload);

  logger.info('Hash verified', { 
    verified, 
    type, 
    timestamp: Date.now() 
  });

  res.json({
    verified,
    hash: generatedHash
  });
});

export default router;
