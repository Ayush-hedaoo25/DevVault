import Snippet from '../models/Snippet.js';
import ApiError from '../utils/ApiError.js';

// GET /api/snippets
export const getSnippets = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = { isPublic: true };

    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }
    if (req.query.language) {
      filter.language = req.query.language;
    }
    if (req.query.tag) {
      filter.tags = req.query.tag;
    }

    const [snippets, total] = await Promise.all([
      Snippet.find(filter)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Snippet.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: snippets,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/snippets/user/me
export const getMySnippets = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = { author: req.user._id };

    const [snippets, total] = await Promise.all([
      Snippet.find(filter)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Snippet.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: snippets,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/snippets/:id
export const getSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id).populate(
      'author',
      'username avatar bio'
    );
    if (!snippet) return next(new ApiError('Snippet not found', 404));
    if (!snippet.isPublic && (!req.user || String(snippet.author._id) !== String(req.user._id))) {
      return next(new ApiError('Snippet is private', 403));
    }
    res.json({ success: true, data: snippet });
  } catch (err) {
    next(err);
  }
};

// POST /api/snippets
export const createSnippet = async (req, res, next) => {
  try {
    const { title, description, code, language, tags, isPublic } = req.body;
    const snippet = await Snippet.create({
      title,
      description,
      code,
      language,
      tags,
      isPublic,
      author: req.user._id,
    });
    const populated = await snippet.populate('author', 'username avatar');
    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

// PUT /api/snippets/:id
export const updateSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return next(new ApiError('Snippet not found', 404));
    if (String(snippet.author) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to update this snippet', 403));
    }

    const { title, description, code, language, tags, isPublic } = req.body;
    Object.assign(snippet, { title, description, code, language, tags, isPublic, updatedAt: Date.now() });
    await snippet.save();
    await snippet.populate('author', 'username avatar');

    res.json({ success: true, data: snippet });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/snippets/:id
export const deleteSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return next(new ApiError('Snippet not found', 404));
    if (String(snippet.author) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to delete this snippet', 403));
    }
    await snippet.deleteOne();
    res.json({ success: true, message: 'Snippet deleted' });
  } catch (err) {
    next(err);
  }
};

// PUT /api/snippets/:id/like
export const likeSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return next(new ApiError('Snippet not found', 404));

    const userId = req.user._id;
    const alreadyLiked = snippet.likes.some((id) => String(id) === String(userId));

    if (alreadyLiked) {
      snippet.likes = snippet.likes.filter((id) => String(id) !== String(userId));
    } else {
      snippet.likes.push(userId);
    }

    await snippet.save();
    res.json({ success: true, likes: snippet.likes.length, liked: !alreadyLiked });
  } catch (err) {
    next(err);
  }
};
