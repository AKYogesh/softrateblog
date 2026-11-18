const cron = require('node-cron');
const Post = require('../models/Post');
const ActivityLog = require('../models/ActivityLog');

const checkScheduledPosts = async () => {
  try {
    const now = new Date();
    const scheduledPosts = await Post.find({
      status: 'scheduled',
      scheduledAt: { $lte: now }
    });

    if (scheduledPosts.length > 0) {
      console.log(`[Scheduler] Found ${scheduledPosts.length} posts due for publication.`);
      
      for (const post of scheduledPosts) {
        post.status = 'published';
        post.publishedAt = post.scheduledAt || now;
        await post.save();

        console.log(`[Scheduler] Auto-published article: "${post.title}" (ID: ${post._id})`);

        await ActivityLog.create({
          action: 'POST_PUBLISHED',
          entityType: 'post',
          entityId: post._id.toString(),
          title: `Scheduled article published: ${post.title}`,
          details: `Post transitioned automatically from 'scheduled' to 'published'.`
        });
      }
    }
  } catch (error) {
    console.error(`[Scheduler] Error checking scheduled posts:`, error.message);
  }
};

const initScheduler = () => {
  // Check every minute
  cron.schedule('* * * * *', () => {
    checkScheduledPosts();
  });
  console.log(`[Scheduler] Automated post publishing scheduler initialized (runs every 60s).`);
};

module.exports = { initScheduler, checkScheduledPosts };
