import { Router } from 'express';
import { checkBusinessSlug, getBusinessLoginBrandingBySlug } from '../controllers/business.controller';

const router = Router();

/**
 * @swagger
 * /api/business/slug/{slug}/login-branding:
 *   get:
 *     summary: Get public login branding by business slug
 *     tags: [Business]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Business Slug
 *     responses:
 *       200:
 *         description: Business name, slug, and logo fetched successfully
 *       404:
 *         description: Business not found
 */
router.get('/slug/:slug/login-branding', getBusinessLoginBrandingBySlug);

/**
 * @swagger
 * /api/business/slug/{slug}/exists:
 *   get:
 *     summary: Check if business slug exists
 *     tags: [Business]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Business slug to check
 *     responses:
 *       200:
 *         description: Slug check successful
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         exists:
 *                           type: boolean
 *       400:
 *         description: Invalid slug
 */
router.get('/slug/:slug/exists', checkBusinessSlug);

export default router;
