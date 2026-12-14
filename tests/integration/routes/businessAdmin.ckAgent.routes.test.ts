import express from 'express';
import request from 'supertest';
import { UserRole } from '@prisma/client';

var mockUpdateCkAgentAccess: jest.Mock;

jest.mock('../../../src/services/businessAdmin.service', () => ({
  BusinessAdminService: {
    updateCkAgentAccess: (...args: unknown[]) => mockUpdateCkAgentAccess(...args),
  },
}));
jest.mock('../../../src/utils/logger');

import businessAdminRoutes from '../../../src/routes/businessAdmin.routes';
import { errorHandler } from '../../../src/middlewares/error.middleware';

describe('Superadmin CK Agent access route', () => {
  let currentUser: { id: number; role: UserRole };
  const app = express();

  beforeAll(() => {
    app.use(express.json());
    app.use((req: express.Request & { user?: typeof currentUser }, _res, next) => {
      req.user = currentUser;
      next();
    });
    app.use('/api/superadmin', businessAdminRoutes);
    app.use(errorHandler);
  });

  beforeEach(() => {
    currentUser = { id: 1, role: UserRole.SUPERADMIN };
    mockUpdateCkAgentAccess = jest.fn().mockResolvedValue({ id: 12, ckAgentEnabled: false });
  });

  it('lets a superadmin disable CK Agent for a business', async () => {
    const response = await request(app)
      .patch('/api/superadmin/businesses/12/ck-agent')
      .send({ enabled: false });

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({ id: 12, ckAgentEnabled: false });
    expect(mockUpdateCkAgentAccess).toHaveBeenCalledWith(12, false);
  });

  it('rejects non-superadmins', async () => {
    currentUser = { id: 2, role: UserRole.ADMIN };

    const response = await request(app)
      .patch('/api/superadmin/businesses/12/ck-agent')
      .send({ enabled: false });

    expect(response.status).toBe(403);
    expect(mockUpdateCkAgentAccess).not.toHaveBeenCalled();
  });
});
