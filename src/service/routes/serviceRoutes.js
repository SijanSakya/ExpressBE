import express from 'express';
import { serviceController } from '../controllers/serviceController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: services
 *   description: API endpoints for managing services
 */

/**
 * @swagger
 * /api/services:
 *   get:
 *     summary: Get all services
 *     tags: [services]
 *     responses:
 *       200:
 *         description: List of services
 */

router.get('/', (req, res) => serviceController.getAll(req, res));

// keep static paths BEFORE dynamic ones
router.get('/search', (req, res) => serviceController.search(req, res));
router.get('/sort', (req, res) => serviceController.sort(req, res));

// dynamic route always at the bottom
router.get('/:id', (req, res) => serviceController.getById(req, res));

export default router;
