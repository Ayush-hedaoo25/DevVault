import mongoose from 'mongoose';

const toolSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  description: { type: String, required: [true, 'Description is required'] },
  url: { type: String, required: [true, 'URL is required'] },
  category: {
    type: String,
    enum: ['IDE', 'CI/CD', 'Monitoring', 'Security', 'Database', 'Cloud', 'Testing', 'Other'],
    required: [true, 'Category is required'],
  },
  logo: { type: String, default: '' },
  pricing: {
    type: String,
    enum: ['Free', 'Freemium', 'Paid'],
    required: [true, 'Pricing is required'],
  },
  tags: [{ type: String, trim: true }],
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

toolSchema.index({ name: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Tool', toolSchema);
