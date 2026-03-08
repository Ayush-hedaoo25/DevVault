import { Router } from 'express';
import { body } from 'express-validator';
import {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  likeArticle,
  getMyArticles,
} from '../controllers/articleController.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = Router();

const articleValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('category')
    .isIn(['Tutorial', 'Guide', 'Opinion', 'News', 'Review'])
    .withMessage('Invalid category'),
];

router.get('/', getArticles);
router.get('/user/me', protect, getMyArticles);
router.get('/:id', getArticle);
router.post('/', protect, articleValidation, validate, createArticle);
router.put('/:id', protect, articleValidation, validate, updateArticle);
router.delete('/:id', protect, deleteArticle);
router.put('/:id/like', protect, likeArticle);

export default router;
