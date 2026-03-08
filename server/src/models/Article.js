import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  content: { type: String, required: [true, 'Content is required'] },
  coverImage: { type: String, default: '' },
  category: {
    type: String,
    enum: ['Tutorial', 'Guide', 'Opinion', 'News', 'Review'],
    required: [true, 'Category is required'],
  },
  tags: [{ type: String, trim: true }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  readingTime: { type: Number },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

articleSchema.index({ title: 'text', content: 'text', tags: 'text' });

articleSchema.pre('save', function (next) {
  const wordCount = this.content.trim().split(/\s+/).length;
  this.readingTime = Math.ceil(wordCount / 200);
  next();
});

export default mongoose.model('Article', articleSchema);
