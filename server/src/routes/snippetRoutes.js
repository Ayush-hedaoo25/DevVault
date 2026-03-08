import { Router } from 'express';
import { body } from 'express-validator';
import {
  getSnippets,
  getSnippet,
  createSnippet,
  updateSnippet,
  deleteSnippet,
  likeSnippet,
  getMySnippets,
} from '../controllers/snippetController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = Router();

const snippetValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('code').notEmpty().withMessage('Code is required'),
  body('language').notEmpty().withMessage('Language is required'),
];

router.get('/', getSnippets);
router.get('/user/me', protect, getMySnippets);
router.get('/:id', getSnippet);
router.post('/', protect, snippetValidation, validate, createSnippet);
router.put('/:id', protect, snippetValidation, validate, updateSnippet);
router.delete('/:id', protect, deleteSnippet);
router.put('/:id/like', protect, likeSnippet);

export default router;
