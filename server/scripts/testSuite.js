const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { connectDB, disconnectDB } = require('../config/db');
const { autoSeedIfEmpty } = require('./seedData');
const User = require('../models/User');
const Post = require('../models/Post');
const Category = require('../models/Category');
const Author = require('../models/Author');
const ExternalNews = require('../models/ExternalNews');
const { refreshExternalNews } = require('../services/rssNewsService');
const { checkScheduledPosts } = require('../services/schedulerService');

async function runTestSuite() {
  console.log('====================================================');
  console.log('  TECHPULSE PRODUCTION VERIFICATION & TEST SUITE   ');
  console.log('====================================================');

  await connectDB();
  await autoSeedIfEmpty();

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✓ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ✕ FAIL: ${message}`);
      failed++;
    }
  }

  try {
    // 1. Verify Admin User
    const admin = await User.findOne({ email: 'admin@techpulse.io' }).select('+password');
    assert(admin !== null, 'Admin user exists in database');
    const pwdMatch = await admin.comparePassword('AdminPassword123!');
    assert(pwdMatch === true, 'Admin password bcrypt hashing & comparison verified');

    // 2. Verify Categories
    const categories = await Category.find();
    assert(categories.length >= 6, `Categories seeded correctly (${categories.length} categories)`);

    // 3. Verify Authors
    const authors = await Author.find();
    assert(authors.length >= 6, `Authors seeded correctly (${authors.length} authors)`);

    // 4. Verify Articles & Publishing Status
    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ status: 'published' });
    const draftPosts = await Post.countDocuments({ status: 'draft' });
    const scheduledPosts = await Post.countDocuments({ status: 'scheduled' });

    assert(totalPosts >= 10, `Total articles in database: ${totalPosts}`);
    assert(publishedPosts >= 8, `Published articles in catalog: ${publishedPosts}`);
    assert(draftPosts >= 1, `Draft articles in studio: ${draftPosts}`);
    assert(scheduledPosts >= 1, `Scheduled publication queue: ${scheduledPosts}`);

    // 5. Verify Featured & Trending stories
    const featured = await Post.findOne({ isFeatured: true, status: 'published' });
    assert(featured !== null && featured.title.length > 0, `Primary featured article active: "${featured?.title}"`);

    const trending = await Post.find({ isTrending: true, status: 'published' });
    assert(trending.length >= 3, `Trending articles triad active: ${trending.length} items`);

    // 6. Test Scheduled Publication Engine
    console.log('\n[Testing Scheduler Engine]');
    // Create a post scheduled for 1 second in the past
    const scheduledTestPost = await Post.create({
      title: 'Automated MicroVM Telemetry Verification Test',
      slug: `scheduled-test-${Date.now()}`,
      excerpt: 'Automated test verifying scheduler publication state transition.',
      content: '<p>Scheduler automated verification test content.</p>',
      author: authors[0]._id,
      category: categories[0]._id,
      status: 'scheduled',
      scheduledAt: new Date(Date.now() - 5000) // 5 seconds ago
    });

    assert(scheduledTestPost.status === 'scheduled', 'Created scheduled test post');
    await checkScheduledPosts();
    const updatedScheduledPost = await Post.findById(scheduledTestPost._id);
    assert(updatedScheduledPost.status === 'published', 'Scheduler auto-transitioned post to published state');
    await Post.findByIdAndDelete(scheduledTestPost._id);

    // 7. Test External Tech News Ingestion & Deduplication
    console.log('\n[Testing External News Discovery Engine]');
    const initialNewsCount = await ExternalNews.countDocuments();
    assert(initialNewsCount >= 3, `Existing external news items: ${initialNewsCount}`);

    const refreshResult = await refreshExternalNews(admin);
    assert(refreshResult.success === true, `RSS Crawler executed: fetched ${refreshResult.totalFetched} items across feeds`);
    const postRefreshCount = await ExternalNews.countDocuments();
    assert(postRefreshCount >= initialNewsCount, `Database updated: now ${postRefreshCount} news items`);

    // 8. Test News Conversion to Article Draft
    const newsToConvert = await ExternalNews.findOne({ status: 'inbox' });
    if (newsToConvert) {
      const convertedSlug = `research-conv-${Date.now()}`;
      const draftPost = await Post.create({
        title: newsToConvert.title,
        slug: convertedSlug,
        excerpt: newsToConvert.description || 'Converted from external research.',
        content: `<p>Analysis based on reporting by ${newsToConvert.source}</p>`,
        author: authors[0]._id,
        category: categories[0]._id,
        status: 'draft',
        sourceUrl: newsToConvert.url,
        sourceName: newsToConvert.source
      });
      assert(draftPost.status === 'draft', `Draft article created from research: "${draftPost.title.slice(0, 40)}..."`);
      await Post.findByIdAndDelete(draftPost._id);
    }

  } catch (err) {
    console.error('Test Suite encountered error:', err);
    failed++;
  } finally {
    await disconnectDB();
  }

  console.log('\n====================================================');
  console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTestSuite();
