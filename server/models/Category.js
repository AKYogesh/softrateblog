const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide category name'],
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: 'auto_stories'
  },
  color: {
    type: String,
    default: 'secondary'
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

CategorySchema.virtual('articleCount', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'category',
  count: true,
  match: { status: 'published' }
});

module.exports = mongoose.model('Category', CategorySchema);
