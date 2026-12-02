import { Router } from 'express';
import * as reportController from '../controllers/report.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

// Public-ish: categories needed for the form (still behind auth for consistency)
router.get('/categories', authenticate, reportController.listCategories);

router.post('/', authenticate, reportController.createReport);
router.get('/mine', authenticate, reportController.myReports);
router.get('/:id', authenticate, reportController.getReport);

export default router;
