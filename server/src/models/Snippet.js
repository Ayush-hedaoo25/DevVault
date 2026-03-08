import mongoose from 'mongoose';

const snippetSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  description: { type: String, trim: true, default: '' },
  code: { type: String, required: [true, 'Code is required'] },
  language: { type: String, required: [true, 'Language is required'] },
  tags: [{ type: String, trim: true }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isPublic: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

snippetSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Snippet', snippetSchema);
