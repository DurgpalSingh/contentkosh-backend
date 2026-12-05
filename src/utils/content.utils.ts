import { IUser } from '../dtos/auth.dto';
import { ForbiddenError } from '../errors/api.errors';

export function getContentBusinessId(user: IUser): number {
  if (!user.businessId) {
    throw new ForbiddenError('A business account is required to store PDF highlights');
  }
  return user.businessId;
}
