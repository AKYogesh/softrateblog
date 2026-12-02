const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Category = require('../models/Category');
const Tag = require('../models/Tag');
const Author = require('../models/Author');
const ExternalNews = require('../models/ExternalNews');
const ActivityLog = require('../models/ActivityLog');
const { protect, authorize } = require('../middleware/auth');
const { escapeRegex, isValidObjectId } = require('../utils/validators');

// Protect all admin routes
router.use(protect, authorize('admin', 'editor'));

const pickFields = (source, allowed) => {
  const result = {};
  for (const key of allowed) {
    if (source[key] !== undefined) {
      result[key] = source[key];
    }
  }
  return result;
};

// Helper to generate slug
const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Helper to estimate reading time
const calcReadingTime = (content) => {
  const wordsPerMinute = 200;
  const wordCount = content.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  return `${minutes} min read`;
};

// ==========================================
// 1. DASHBOARD TELEMETRY STATS
// ==========================================
router.get('/stats', async (req, res) => {
  try {
    const [
      totalPosts,
      publishedPosts,
      draftPosts,
      scheduledPosts,
      totalCategories,
      totalAuthors,
      totalNews,
      recentPosts,
      recentActivity,
      viewAgg
    ] = await Promise.all([
      Post.countDocuments(),
      Post.countDocuments({ status: 'published' }),
      Post.countDocuments({ status: 'draft' }),
      Post.countDocuments({ status: 'scheduled' }),
      Category.countDocuments(),
      Author.countDocuments(),
      ExternalNews.countDocuments({ status: 'inbox' }),
      Post.find().sort({ createdAt: -1 }).limit(5).populate('author', 'name').populate('category', 'name'),
      ActivityLog.find().sort({ createdAt: -1 }).limit(8).populate('user', 'name'),
      Post.aggregate([{ $group: { _id: null, totalViews: { $sum: '$views' }, totalLikes: { $sum: '$likes' } } }])
    ]);

    const totalViews = viewAgg[0]?.totalViews || 0;
    const totalLikes = viewAgg[0]?.totalLikes || 0;

    res.json({
      success: true,
      stats: {
        totalPosts,
        publishedPosts,
        draftPosts,
        scheduledPosts,
        totalCategories,
        totalAuthors,
        unreviewedNews: totalNews,
        totalViews,
        totalLikes
      },
      recentPosts,
      recentActivity
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==========================================
// 2. ARTICLE CMS CRUD
// ==========================================

// GET /api/admin/posts
router.get('/posts', async (req, res) => {
  try {
    const { status, category, search, page = 1, limit = 15, sort = 'newest' } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }
    if (category && category !== 'all') {
      query.category = category;
    }
    if (search && typeof search === 'string' && search.trim()) {
      const term = escapeRegex(search.trim());
      query.$or = [
        { title: { $regex: term, $options: 'i' } },
        { excerpt: { $regex: term, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 15;
    const skip = (pageNum - 1) * limitNum;

    let sortOpt = { createdAt: -1 };
    if (sort === 'views') sortOpt = { views: -1 };
    if (sort === 'publishedAt') sortOpt = { publishedAt: -1 };

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .populate('author', 'name avatar')
      .populate('category', 'name slug color')
      .populate('tags', 'name slug')
      .sort(sortOpt)
      .skip(skip)
      .limit(limitNum);

    res.json({
      success: true,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: posts
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/admin/posts/:id
router.get('/posts/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid article ID' });
    }
    const post = await Post.findById(req.params.id)
      .populate('author')
      .populate('category')
      .populate('tags');
    if (!post) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/admin/posts
router.post('/posts', async (req, res) => {
  try {
    const {
      title,
      slug: customSlug,
      excerpt,
      content,
      featuredImage,
      featuredImageCaption,
      author,
      category,
      tags,
      status = 'draft',
      scheduledAt,
      isFeatured = false,
      isTrending = false,
      isEditorsPick = false,
      seoTitle,
      seoDescription,
      sourceUrl,
      sourceName
    } = req.body;

    if (!title || !content || !category || !author) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, content, category, and author.'
      });
    }

    // Generate or ensure unique slug
    let slug = customSlug ? generateSlug(customSlug) : generateSlug(title);
    let existingPost = await Post.findOne({ slug });
    if (existingPost) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const readingTime = calcReadingTime(content);

    const postData = {
      title,
      slug,
      excerpt: excerpt || content.replace(/<[^>]*>/g, ' ').slice(0, 160).trim() + '...',
      content,
      featuredImage: featuredImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvnvAQD2jhNA9N7aJqaafuQ2DY-hXiulUpnvCUzd-8TR5tAgQIdE6OYnwl4xgGTtiAALSWM_Z0EZpJbR0RGjnTqlGubWt7o3_6l_bcTvt7KUKIgbFHUQ16luOjJEf6Khh8cXWvQiJDydnnziltOjDl5DN6Zq9hs1q5Hrqr8J-Sfush15HkiFZc6tOO4289bciELbklcGfU7BCEVMhey_eExukSkenwVKJ_xeFV80',
      featuredImageCaption,
      author,
      category,
      tags: tags || [],
      status,
      readingTime,
      isFeatured,
      isTrending,
      isEditorsPick,
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || excerpt,
      sourceUrl,
      sourceName
    };

    if (status === 'published') {
      postData.publishedAt = new Date();
    } else if (status === 'scheduled') {
      if (!scheduledAt) {
        return res.status(400).json({ success: false, message: 'Please provide a scheduled publication date and time.' });
      }
      postData.scheduledAt = new Date(scheduledAt);
    }

    const post = await Post.create(postData);

    // Increment author paper count
    await Author.findByIdAndUpdate(author, { $inc: { paperCount: 1 } });

    // Log activity
    await ActivityLog.create({
      action: status === 'published' ? 'POST_PUBLISHED' : (status === 'scheduled' ? 'POST_SCHEDULED' : 'POST_CREATED'),
      entityType: 'post',
      entityId: post._id.toString(),
      title: `Article created: ${post.title}`,
      details: `Status set to ${status}.`,
      user: req.user._id
    });

    res.status(201).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/admin/posts/:id
router.put('/posts/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid article ID' });
    }
    let post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    const updates = pickFields(req.body, [
      'title', 'slug', 'excerpt', 'content', 'featuredImage', 'featuredImageCaption',
      'author', 'category', 'tags', 'status', 'scheduledAt',
      'isFeatured', 'isTrending', 'isEditorsPick', 'rankOrder',
      'benchmarks', 'seoTitle', 'seoDescription', 'sourceUrl', 'sourceName'
    ]);

    if (updates.title && !updates.slug) {
      // Keep existing slug unless updated explicitly
    }
    if (updates.slug && updates.slug !== post.slug) {
      updates.slug = generateSlug(updates.slug);
      const exists = await Post.findOne({ slug: updates.slug, _id: { $ne: post._id } });
      if (exists) {
        updates.slug = `${updates.slug}-${Date.now().toString().slice(-4)}`;
      }
    }

    if (updates.content) {
      updates.readingTime = calcReadingTime(updates.content);
    }

    if (updates.status === 'published' && post.status !== 'published') {
      updates.publishedAt = new Date();
    } else if (updates.status === 'scheduled' && updates.scheduledAt) {
      updates.scheduledAt = new Date(updates.scheduledAt);
    }

    post = await Post.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

    await ActivityLog.create({
      action: 'POST_UPDATED',
      entityType: 'post',
      entityId: post._id.toString(),
      title: `Article updated: ${post.title}`,
      user: req.user._id
    });

    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/admin/posts/:id
router.delete('/posts/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid article ID' });
    }
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    await Post.findByIdAndDelete(req.params.id);
    if (post.author) {
      await Author.updateOne({ _id: post.author, paperCount: { $gt: 0 } }, { $inc: { paperCount: -1 } });
    }

    await ActivityLog.create({
      action: 'POST_DELETED',
      entityType: 'post',
      entityId: req.params.id,
      title: `Deleted article: ${post.title}`,
      user: req.user._id
    });

    res.json({ success: true, message: 'Article deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/admin/posts/:id/publish - Quick publish toggle
router.post('/posts/:id/publish', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid article ID' });
    }
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    post.status = post.status === 'published' ? 'draft' : 'published';
    if (post.status === 'published') {
      post.publishedAt = new Date();
    }
    await post.save();

    res.json({ success: true, status: post.status, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==========================================
// 3. CATEGORIES MANAGEMENT
// ==========================================
router.post('/categories', async (req, res) => {
  try {
    const { name, slug: customSlug, description, icon, color, featured } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const slug = customSlug ? generateSlug(customSlug) : generateSlug(name);
    const category = await Category.create({ name, slug, description, icon, color, featured });

    await ActivityLog.create({
      action: 'CATEGORY_CREATED',
      entityType: 'category',
      entityId: category._id.toString(),
      title: `Category created: ${category.name}`,
      user: req.user._id
    });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/categories/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid category ID' });
    }
    const catUpdates = pickFields(req.body, ['name', 'slug', 'description', 'icon', 'color', 'featured']);
    if (catUpdates.slug) catUpdates.slug = generateSlug(catUpdates.slug);
    const category = await Category.findByIdAndUpdate(req.params.id, catUpdates, { new: true, runValidators: true });
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/categories/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid category ID' });
    }
    const postsUsing = await Post.countDocuments({ category: req.params.id });
    if (postsUsing > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category. There are ${postsUsing} articles associated with this category.`
      });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Category removed successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==========================================
// 4. AUTHORS MANAGEMENT
// ==========================================
router.post('/authors', async (req, res) => {
  try {
    const { name, role, company, bio, avatar, email, website } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Author name is required.' });
    }

    const slug = generateSlug(name) + '-' + Date.now().toString().slice(-4);
    const author = await Author.create({ name, slug, role, company, bio, avatar, email, website });

    await ActivityLog.create({
      action: 'AUTHOR_CREATED',
      entityType: 'author',
      entityId: author._id.toString(),
      title: `Author created: ${author.name}`,
      user: req.user._id
    });

    res.status(201).json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/authors/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid author ID' });
    }
    const authorUpdates = pickFields(req.body, ['name', 'role', 'company', 'bio', 'avatar', 'email', 'website', 'socialLinks']);
    const author = await Author.findByIdAndUpdate(req.params.id, authorUpdates, { new: true, runValidators: true });
    if (!author) {
      return res.status(404).json({ success: false, message: 'Author not found' });
    }
    res.json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/authors/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid author ID' });
    }
    const postsUsing = await Post.countDocuments({ author: req.params.id });
    if (postsUsing > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete author. There are ${postsUsing} articles authored by this profile.`
      });
    }

    await Author.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Author deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ==========================================
// 5. TAGS MANAGEMENT
// ==========================================
router.post('/tags', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Tag name is required.' });
    }
    const slug = generateSlug(name);
    const tag = await Tag.create({ name, slug });
    res.status(201).json({ success: true, data: tag });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/tags/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid tag ID' });
    }
    await Tag.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Tag deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
