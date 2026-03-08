import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  content: { type: String, required: [true, 'Content is required'], trim: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resourceType: {
    type: String,
    enum: ['snippet', 'article', 'tool'],
    required: [true, 'Resource type is required'],
  },
  resourceId: { type: mongoose.Schema.Types.ObjectId, required: true },
  parentComment: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

commentSchema.index({ resourceType: 1, resourceId: 1 });

export default mongoose.model('Comment', commentSchema);
