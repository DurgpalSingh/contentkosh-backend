import { NextFunction, Response } from 'express';
import { UserRole } from '@prisma/client';
import { AuthRequest } from '../dtos/auth.dto';
import { ForbiddenError, NotFoundError } from '../errors/api.errors';
import * as businessRepo from '../repositories/business.repo';

export const authorizeAiAgentAccess = async (
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const business = await businessRepo.findBusinessById(Number(req.params.businessId));
    if (!business) {
      throw new NotFoundError('Business');
    }

    if (!business.ckAgentEnabled && req.user?.role !== UserRole.SUPERADMIN) {
      throw new ForbiddenError('CK Agent access is disabled for this business');
    }

    next();
  } catch (error) {
    next(error);
  }
};
