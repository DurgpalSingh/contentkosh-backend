import express from 'express';
import request from 'supertest';
import { UserRole } from '@prisma/client';

var mockQueryKnowledgeBase: jest.Mock;
var mockFindBusinessById: jest.Mock;

jest.mock('../../../src/services/aiChat.service', () => ({
  aiChatService: {
    submitQuery: (...args: unknown[]) => mockQueryKnowledgeBase(...args),
  },
}));
jest.mock('../../../src/repositories/business.repo', () => ({
  findBusinessById: (...args: unknown[]) => mockFindBusinessById(...args),
}));
jest.mock('../../../src/utils/logger');

import { aiKnowledgeBaseRouter } from '../../../src/routes/aiKnowledgeBase.routes';
import { errorHandler } from '../../../src/middlewares/error.middleware';

describe('AI Knowledge Base Routes', () => {
  let currentUser: any;
  const app = express();

  beforeAll(() => {
    app.use(express.json());
    app.use((req: any, _res, next) => {
      req.user = currentUser;
      next();
    });
    app.use('/api/business', aiKnowledgeBaseRouter);
    app.use(errorHandler);
  });

  beforeEach(() => {
    currentUser = { id: 1, email: 'student@test.com', role: UserRole.STUDENT, businessId: 1 };
    mockQueryKnowledgeBase = jest.fn();
    mockQueryKnowledgeBase.mockResolvedValue({ id: 5, status: 'PENDING', assistantResponse: null });
    mockFindBusinessById = jest.fn().mockResolvedValue({ id: 1, ckAgentEnabled: true });
  });

  it('returns the pending chat for an authorized student', async () => {
    const response = await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: 'What is photosynthesis?' });

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({ id: 5, status: 'PENDING', assistantResponse: null });
  });

  it('returns 403 for non-student users', async () => {
    currentUser = { id: 1, email: 'teacher@test.com', role: UserRole.TEACHER, businessId: 1 };

    const response = await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: 'What is photosynthesis?' });

    expect(response.status).toBe(403);
  });

  it('returns 403 for cross-business access', async () => {
    const response = await request(app)
      .post('/api/business/2/ai/kb/query')
      .send({ query: 'What is photosynthesis?' });

    expect(response.status).toBe(403);
  });

  it('rejects CK Agent requests when access is disabled for the business', async () => {
    mockFindBusinessById.mockResolvedValue({ id: 1, ckAgentEnabled: false });

    const response = await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: 'What is photosynthesis?' });

    expect(response.status).toBe(403);
    expect(mockQueryKnowledgeBase).not.toHaveBeenCalled();
  });

  it('allows a superadmin to query CK Agent when business access is disabled', async () => {
    currentUser = { id: 9, email: 'admin@test.com', role: UserRole.SUPERADMIN };
    mockFindBusinessById.mockResolvedValue({ id: 1, ckAgentEnabled: false });

    const response = await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: 'What is photosynthesis?' });

    expect(response.status).toBe(200);
    expect(mockQueryKnowledgeBase).toHaveBeenCalledWith(
      expect.objectContaining({ businessId: 1, user: currentUser }),
    );
  });

  it('returns 400 for invalid payload', async () => {
    const response = await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: '' });

    expect(response.status).toBe(400);
  });

  it('rejects a whitespace-only query without calling the agent', async () => {
    const response = await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: '   ' });

    expect(response.status).toBe(400);
    expect(mockQueryKnowledgeBase).not.toHaveBeenCalled();
  });

  it('passes a trimmed query to the service', async () => {
    await request(app)
      .post('/api/business/1/ai/kb/query')
      .send({ query: '  What is photosynthesis?  ' });

    expect(mockQueryKnowledgeBase).toHaveBeenCalledWith(
      expect.objectContaining({ businessId: 1, query: 'What is photosynthesis?' }),
    );
  });
});
