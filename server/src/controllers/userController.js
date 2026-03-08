import User from '../models/User.js';
import Snippet from '../models/Snippet.js';
import Article from '../models/Article.js';
import Tool from '../models/Tool.js';
import ApiError from '../utils/ApiError.js';

// GET /api/users/:id
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return next(new ApiError('User not found', 404));
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/:id/stats
export const getUserStats = async (req, res, next) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).select('-password');
    if (!user) return next(new ApiError('User not found', 404));

    const [snippetCount, articleCount, toolCount, totalLikesOnSnippets, totalLikesOnArticles] =
      await Promise.all([
        Snippet.countDocuments({ author: userId, isPublic: true }),
        Article.countDocuments({ author: userId }),
        Tool.countDocuments({ submittedBy: userId }),
        Snippet.aggregate([
          { $match: { author: user._id, isPublic: true } },
          { $project: { likeCount: { $size: '$likes' } } },
          { $group: { _id: null, total: { $sum: '$likeCount' } } },
        ]),
        Article.aggregate([
          { $match: { author: user._id } },
          { $project: { likeCount: { $size: '$likes' } } },
          { $group: { _id: null, total: { $sum: '$likeCount' } } },
        ]),
      ]);

    const totalLikes =
      (totalLikesOnSnippets[0]?.total || 0) + (totalLikesOnArticles[0]?.total || 0);

    res.json({
      success: true,
      data: {
        user,
        stats: {
          snippets: snippetCount,
          articles: articleCount,
          tools: toolCount,
          totalLikes,
        },
      },
    });
  } catch (err) {
    next(err);
  }
};
