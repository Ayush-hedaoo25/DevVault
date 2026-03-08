import mongoose from 'mongoose';

const bookmarkSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  url: { type: String, required: [true, 'URL is required'] },
  description: { type: String, trim: true, default: '' },
  category: {
    type: String,
    enum: ['Documentation', 'Tool', 'Tutorial', 'Blog', 'Video', 'Course', 'Other'],
    required: [true, 'Category is required'],
  },
  tags: [{ type: String, trim: true }],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  favicon: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

bookmarkSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Bookmark', bookmarkSchema);
