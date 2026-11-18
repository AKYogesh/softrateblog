const mongoose = require('mongoose');

const ExternalNewsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide article headline'],
    trim: true
  },
  url: {
    type: String,
    required: [true, 'Please provide canonical article URL'],
    unique: true,
    trim: true
  },
  source: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    default: 'General Tech'
  },
  description: {
    type: String,
    default: ''
  },
  imageUrl: {
    type: String,
    default: ''
  },
  publishedAt: {
    type: Date,
    default: Date.now
  },
  guid: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['inbox', 'saved', 'rejected', 'converted'],
    default: 'inbox',
    index: true
  },
  convertedPostId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }
}, {
  timestamps: true
});

ExternalNewsSchema.index({ publishedAt: -1 });

module.exports = mongoose.model('ExternalNews', ExternalNewsSchema);
