const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide article title'],
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  excerpt: {
    type: String,
    required: [true, 'Please provide article summary/excerpt'],
    trim: true,
    maxlength: 500
  },
  content: {
    type: String,
    required: [true, 'Please provide article content'],
  },
  featuredImage: {
    type: String,
    default: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvnvAQD2jhNA9N7aJqaafuQ2DY-hXiulUpnvCUzd-8TR5tAgQIdE6OYnwl4xgGTtiAALSWM_Z0EZpJbR0RGjnTqlGubWt7o3_6l_bcTvt7KUKIgbFHUQ16luOjJEf6Khh8cXWvQiJDydnnziltOjDl5DN6Zq9hs1q5Hrqr8J-Sfush15HkiFZc6tOO4289bciELbklcGfU7BCEVMhey_eExukSkenwVKJ_xeFV80'
  },
  featuredImageCaption: {
    type: String,
    default: ''
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author',
    required: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  tags: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tag'
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'scheduled'],
    default: 'draft',
    index: true
  },
  scheduledAt: {
    type: Date
  },
  publishedAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  readingTime: {
    type: String,
    default: '6 min read'
  },
  isFeatured: {
    type: Boolean,
    default: false,
    index: true
  },
  isTrending: {
    type: Boolean,
    default: false,
    index: true
  },
  isEditorsPick: {
    type: Boolean,
    default: false,
    index: true
  },
  rankOrder: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  benchmarks: {
    reportName: { type: String, default: 'Benchmark Report' },
    version: { type: String, default: 'v4.8-GA' },
    headline: { type: String, default: '410% throughput bump across 12-node clusters' },
    efficiency: { type: String, default: '88.4% Efficiency' }
  },
  seoTitle: {
    type: String,
    trim: true
  },
  seoDescription: {
    type: String,
    trim: true
  },
  sourceUrl: {
    type: String,
    trim: true
  },
  sourceName: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

PostSchema.index({ title: 'text', excerpt: 'text', content: 'text' });

module.exports = mongoose.model('Post', PostSchema);
