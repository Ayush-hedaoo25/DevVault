import { Router } from 'express';
import { getUser, getUserStats } from '../controllers/userController.js';

const router = Router();

router.get('/:id', getUser);
router.get('/:id/stats', getUserStats);

export default router;
