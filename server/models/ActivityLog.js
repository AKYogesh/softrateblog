const mongoose = require('mongoose');

const ActivityLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: [
      'POST_CREATED',
      'POST_UPDATED',
      'POST_PUBLISHED',
      'POST_SCHEDULED',
      'POST_DELETED',
      'CATEGORY_CREATED',
      'CATEGORY_UPDATED',
      'CATEGORY_DELETED',
      'AUTHOR_CREATED',
      'AUTHOR_UPDATED',
      'NEWS_REFRESHED',
      'NEWS_CONVERTED',
      'ADMIN_LOGIN'
    ]
  },
  entityType: {
    type: String,
    default: 'post'
  },
  entityId: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  details: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ActivityLog', ActivityLogSchema);
