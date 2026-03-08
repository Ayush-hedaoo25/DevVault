import Bookmark from '../models/Bookmark.js';
import ApiError from '../utils/ApiError.js';

// GET /api/bookmarks
export const getBookmarks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = { user: req.user._id };

    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.tag) {
      filter.tags = req.query.tag;
    }

    const [bookmarks, total] = await Promise.all([
      Bookmark.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Bookmark.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: bookmarks,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/bookmarks/:id
export const getBookmark = async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) return next(new ApiError('Bookmark not found', 404));
    if (String(bookmark.user) !== String(req.user._id)) {
      return next(new ApiError('Not authorized', 403));
    }
    res.json({ success: true, data: bookmark });
  } catch (err) {
    next(err);
  }
};

// POST /api/bookmarks
export const createBookmark = async (req, res, next) => {
  try {
    const { title, url, description, category, tags, favicon } = req.body;
    const bookmark = await Bookmark.create({
      title,
      url,
      description,
      category,
      tags,
      favicon,
      user: req.user._id,
    });
    res.status(201).json({ success: true, data: bookmark });
  } catch (err) {
    next(err);
  }
};

// PUT /api/bookmarks/:id
export const updateBookmark = async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) return next(new ApiError('Bookmark not found', 404));
    if (String(bookmark.user) !== String(req.user._id)) {
      return next(new ApiError('Not authorized to update this bookmark', 403));
    }

    const { title, url, description, category, tags, favicon } = req.body;
    Object.assign(bookmark, { title, url, description, category, tags, favicon });
    await bookmark.save();

    res.json({ success: true, data: bookmark });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/bookmarks/:id
export const deleteBookmark = async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) return next(new ApiError('Bookmark not found', 404));
    if (String(bookmark.user) !== String(req.user._id)) {
      return next(new ApiError('Not authorized to delete this bookmark', 403));
    }
    await bookmark.deleteOne();
    res.json({ success: true, message: 'Bookmark deleted' });
  } catch (err) {
    next(err);
  }
};
