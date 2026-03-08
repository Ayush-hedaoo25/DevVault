import Article from '../models/Article.js';
import ApiError from '../utils/ApiError.js';

// GET /api/articles
export const getArticles = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.tag) {
      filter.tags = req.query.tag;
    }

    const [articles, total] = await Promise.all([
      Article.find(filter)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Article.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: articles,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/articles/user/me
export const getMyArticles = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = { author: req.user._id };

    const [articles, total] = await Promise.all([
      Article.find(filter)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Article.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: articles,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/articles/:id
export const getArticle = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id).populate('author', 'username avatar bio');
    if (!article) return next(new ApiError('Article not found', 404));
    res.json({ success: true, data: article });
  } catch (err) {
    next(err);
  }
};

// POST /api/articles
export const createArticle = async (req, res, next) => {
  try {
    const { title, content, coverImage, category, tags } = req.body;
    const article = await Article.create({
      title,
      content,
      coverImage,
      category,
      tags,
      author: req.user._id,
    });
    const populated = await article.populate('author', 'username avatar');
    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

// PUT /api/articles/:id
export const updateArticle = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return next(new ApiError('Article not found', 404));
    if (String(article.author) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to update this article', 403));
    }

    const { title, content, coverImage, category, tags } = req.body;
    Object.assign(article, { title, content, coverImage, category, tags, updatedAt: Date.now() });
    await article.save();
    await article.populate('author', 'username avatar');

    res.json({ success: true, data: article });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/articles/:id
export const deleteArticle = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return next(new ApiError('Article not found', 404));
    if (String(article.author) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to delete this article', 403));
    }
    await article.deleteOne();
    res.json({ success: true, message: 'Article deleted' });
  } catch (err) {
    next(err);
  }
};

// PUT /api/articles/:id/like
export const likeArticle = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return next(new ApiError('Article not found', 404));

    const userId = req.user._id;
    const alreadyLiked = article.likes.some((id) => String(id) === String(userId));

    if (alreadyLiked) {
      article.likes = article.likes.filter((id) => String(id) !== String(userId));
    } else {
      article.likes.push(userId);
    }

    await article.save();
    res.json({ success: true, likes: article.likes.length, liked: !alreadyLiked });
  } catch (err) {
    next(err);
  }
};
