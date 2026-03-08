import Comment from '../models/Comment.js';
import ApiError from '../utils/ApiError.js';

// GET /api/comments/:resourceType/:resourceId
export const getComments = async (req, res, next) => {
  try {
    const { resourceType, resourceId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const filter = { resourceType, resourceId, parentComment: null };

    const [comments, total] = await Promise.all([
      Comment.find(filter)
        .populate('author', 'username avatar')
        .populate({
          path: 'parentComment',
          populate: { path: 'author', select: 'username avatar' },
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Comment.countDocuments(filter),
    ]);

    // Fetch replies for each top-level comment
    const commentsWithReplies = await Promise.all(
      comments.map(async (comment) => {
        const replies = await Comment.find({ parentComment: comment._id })
          .populate('author', 'username avatar')
          .sort({ createdAt: 1 });
        return { ...comment.toObject(), replies };
      })
    );

    res.json({
      success: true,
      data: commentsWithReplies,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/comments
export const createComment = async (req, res, next) => {
  try {
    const { content, resourceType, resourceId, parentComment } = req.body;
    const comment = await Comment.create({
      content,
      resourceType,
      resourceId,
      parentComment: parentComment || null,
      author: req.user._id,
    });
    await comment.populate('author', 'username avatar');
    res.status(201).json({ success: true, data: comment });
  } catch (err) {
    next(err);
  }
};

// PUT /api/comments/:id
export const updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return next(new ApiError('Comment not found', 404));
    if (String(comment.author) !== String(req.user._id)) {
      return next(new ApiError('Not authorized to update this comment', 403));
    }

    comment.content = req.body.content;
    comment.updatedAt = Date.now();
    await comment.save();
    await comment.populate('author', 'username avatar');

    res.json({ success: true, data: comment });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/comments/:id
export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return next(new ApiError('Comment not found', 404));
    if (String(comment.author) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to delete this comment', 403));
    }

    // Delete replies as well
    await Comment.deleteMany({ parentComment: comment._id });
    await comment.deleteOne();

    res.json({ success: true, message: 'Comment deleted' });
  } catch (err) {
    next(err);
  }
};
