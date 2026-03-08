import { Router } from 'express';
import { body } from 'express-validator';
import {
  getBookmarks,
  getBookmark,
  createBookmark,
  updateBookmark,
  deleteBookmark,
} from '../controllers/bookmarkController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = Router();

const bookmarkValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('url').isURL().withMessage('Please enter a valid URL'),
  body('category')
    .isIn(['Documentation', 'Tool', 'Tutorial', 'Blog', 'Video', 'Course', 'Other'])
    .withMessage('Invalid category'),
];

router.use(protect);

router.get('/', getBookmarks);
router.get('/:id', getBookmark);
router.post('/', bookmarkValidation, validate, createBookmark);
router.put('/:id', bookmarkValidation, validate, updateBookmark);
router.delete('/:id', deleteBookmark);

export default router;
