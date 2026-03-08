import Tool from '../models/Tool.js';
import ApiError from '../utils/ApiError.js';

// GET /api/tools
export const getTools = async (req, res, next) => {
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
    if (req.query.pricing) {
      filter.pricing = req.query.pricing;
    }
    if (req.query.featured === 'true') {
      filter.featured = true;
    }
    if (req.query.tag) {
      filter.tags = req.query.tag;
    }

    const [tools, total] = await Promise.all([
      Tool.find(filter)
        .populate('submittedBy', 'username avatar')
        .sort({ featured: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Tool.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: tools,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/:id
export const getTool = async (req, res, next) => {
  try {
    const tool = await Tool.findById(req.params.id).populate('submittedBy', 'username avatar bio');
    if (!tool) return next(new ApiError('Tool not found', 404));
    res.json({ success: true, data: tool });
  } catch (err) {
    next(err);
  }
};

// POST /api/tools
export const createTool = async (req, res, next) => {
  try {
    const { name, description, url, category, logo, pricing, tags } = req.body;
    const tool = await Tool.create({
      name,
      description,
      url,
      category,
      logo,
      pricing,
      tags,
      submittedBy: req.user._id,
    });
    const populated = await tool.populate('submittedBy', 'username avatar');
    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

// PUT /api/tools/:id
export const updateTool = async (req, res, next) => {
  try {
    const tool = await Tool.findById(req.params.id);
    if (!tool) return next(new ApiError('Tool not found', 404));
    if (String(tool.submittedBy) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to update this tool', 403));
    }

    const { name, description, url, category, logo, pricing, tags, featured } = req.body;
    const updates = { name, description, url, category, logo, pricing, tags };
    if (req.user.role === 'admin' && featured !== undefined) {
      updates.featured = featured;
    }

    Object.assign(tool, updates);
    await tool.save();
    await tool.populate('submittedBy', 'username avatar');

    res.json({ success: true, data: tool });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tools/:id
export const deleteTool = async (req, res, next) => {
  try {
    const tool = await Tool.findById(req.params.id);
    if (!tool) return next(new ApiError('Tool not found', 404));
    if (String(tool.submittedBy) !== String(req.user._id) && req.user.role !== 'admin') {
      return next(new ApiError('Not authorized to delete this tool', 403));
    }
    await tool.deleteOne();
    res.json({ success: true, message: 'Tool deleted' });
  } catch (err) {
    next(err);
  }
};

// PUT /api/tools/:id/vote
export const voteTool = async (req, res, next) => {
  try {
    const tool = await Tool.findById(req.params.id);
    if (!tool) return next(new ApiError('Tool not found', 404));

    const { vote } = req.body; // 'up' | 'down'
    if (!['up', 'down'].includes(vote)) {
      return next(new ApiError('Vote must be "up" or "down"', 400));
    }

    const userId = req.user._id;
    const upvoted = tool.upvotes.some((id) => String(id) === String(userId));
    const downvoted = tool.downvotes.some((id) => String(id) === String(userId));

    // Remove from both lists first
    tool.upvotes = tool.upvotes.filter((id) => String(id) !== String(userId));
    tool.downvotes = tool.downvotes.filter((id) => String(id) !== String(userId));

    if (vote === 'up' && !upvoted) {
      tool.upvotes.push(userId);
    } else if (vote === 'down' && !downvoted) {
      tool.downvotes.push(userId);
    }

    await tool.save();
    res.json({
      success: true,
      upvotes: tool.upvotes.length,
      downvotes: tool.downvotes.length,
      userVote: tool.upvotes.some((id) => String(id) === String(userId))
        ? 'up'
        : tool.downvotes.some((id) => String(id) === String(userId))
        ? 'down'
        : null,
    });
  } catch (err) {
    next(err);
  }
};
