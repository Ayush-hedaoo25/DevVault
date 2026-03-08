import { Router } from 'express';
import { body } from 'express-validator';
import {
  getTools,
  getTool,
  createTool,
  updateTool,
  deleteTool,
  voteTool,
} from '../controllers/toolController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = Router();

const toolValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('url').isURL().withMessage('Please enter a valid URL'),
  body('category')
    .isIn(['IDE', 'CI/CD', 'Monitoring', 'Security', 'Database', 'Cloud', 'Testing', 'Other'])
    .withMessage('Invalid category'),
  body('pricing').isIn(['Free', 'Freemium', 'Paid']).withMessage('Invalid pricing'),
];

router.get('/', getTools);
router.get('/:id', getTool);
router.post('/', protect, toolValidation, validate, createTool);
router.put('/:id', protect, updateTool);
router.delete('/:id', protect, deleteTool);
router.put('/:id/vote', protect, [body('vote').isIn(['up', 'down']).withMessage('Vote must be up or down')], validate, voteTool);

export default router;
