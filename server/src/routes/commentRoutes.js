import { Router } from 'express';
import { body } from 'express-validator';
import {
  getComments,
  createComment,
  updateComment,
  deleteComment,
} from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = Router();

router.get('/:resourceType/:resourceId', getComments);

router.post(
  '/',
  protect,
  [
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('resourceType')
      .isIn(['snippet', 'article', 'tool'])
      .withMessage('Invalid resource type'),
    body('resourceId').notEmpty().withMessage('Resource ID is required'),
  ],
  validate,
  createComment
);

router.put(
  '/:id',
  protect,
  [body('content').trim().notEmpty().withMessage('Content is required')],
  validate,
  updateComment
);

router.delete('/:id', protect, deleteComment);

export default router;
