const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Category = require('../models/Category');
const { escapeRegex, isValidObjectId } = require('../utils/validators');

// GET /api/posts - Public article catalog
router.get('/', async (req, res) => {
  try {
    const { category, search, sort = 'newest', page = 1, limit = 9 } = req.query;
    const query = { status: 'published' };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 9));

    // Category filter
    if (category && category !== 'all') {
      const catDoc = await Category.findOne({ slug: String(category) });
      if (!catDoc) {
        return res.json({
          success: true,
          count: 0,
          total: 0,
          page: pageNum,
          pages: 0,
          data: []
        });
      }
      query.category = catDoc._id;
    }

    // Search filter
    if (search && typeof search === 'string' && search.trim()) {
      const term = escapeRegex(search.trim());
      query.$or = [
        { title: { $regex: term, $options: 'i' } },
        { excerpt: { $regex: term, $options: 'i' } }
      ];
    }

    // Sort options
    let sortOption = { publishedAt: -1 };
    if (sort === 'popular') {
      sortOption = { views: -1, publishedAt: -1 };
    } else if (sort === 'trending') {
      sortOption = { isTrending: -1, views: -1, publishedAt: -1 };
    } else if (sort === 'citations') {
      sortOption = { likes: -1, publishedAt: -1 };
    }

    const skip = (pageNum - 1) * limitNum;

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .populate('author', 'name role avatar company')
      .populate('category', 'name slug color icon')
      .populate('tags', 'name slug')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.json({
      success: true,
      count: posts.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: posts
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/posts/featured - Primary featured article
router.get('/featured', async (req, res) => {
  try {
    let post = await Post.findOne({ status: 'published', isFeatured: true })
      .populate('author', 'name role avatar company bio')
      .populate('category', 'name slug color icon')
      .populate('tags', 'name slug')
      .sort({ publishedAt: -1 });

    if (!post) {
      post = await Post.findOne({ status: 'published' })
        .populate('author', 'name role avatar company bio')
        .populate('category', 'name slug color icon')
        .populate('tags', 'name slug')
        .sort({ publishedAt: -1 });
    }

    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/posts/trending - Trending articles triad
router.get('/trending', async (req, res) => {
  try {
    let posts = await Post.find({ status: 'published', isTrending: true })
      .populate('author', 'name role avatar company')
      .populate('category', 'name slug color icon')
      .sort({ publishedAt: -1 })
      .limit(3);

    if (posts.length < 3) {
      const more = await Post.find({ status: 'published', _id: { $nin: posts.map(p => p._id) } })
        .populate('author', 'name role avatar company')
        .populate('category', 'name slug color icon')
        .sort({ views: -1, publishedAt: -1 })
        .limit(3 - posts.length);
      posts = [...posts, ...more];
    }

    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/posts/editors-picks - Editor's top picks for sidebar
router.get('/editors-picks', async (req, res) => {
  try {
    let posts = await Post.find({ status: 'published', isEditorsPick: true })
      .populate('author', 'name')
      .populate('category', 'name slug')
      .sort({ rankOrder: 1, publishedAt: -1 })
      .limit(3);

    if (posts.length < 3) {
      const more = await Post.find({ status: 'published', _id: { $nin: posts.map(p => p._id) } })
        .populate('author', 'name')
        .populate('category', 'name slug')
        .sort({ views: -1 })
        .limit(3 - posts.length);
      posts = [...posts, ...more];
    }

    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/posts/related/:id - 3 related articles
router.get('/related/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid article ID' });
    }
    const currentPost = await Post.findById(req.params.id);
    if (!currentPost) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    let related = await Post.find({
      status: 'published',
      _id: { $ne: currentPost._id },
      category: currentPost.category
    })
      .populate('author', 'name role')
      .populate('category', 'name slug color')
      .sort({ publishedAt: -1 })
      .limit(3);

    if (related.length < 3) {
      const filler = await Post.find({
        status: 'published',
        _id: { $nin: [currentPost._id, ...related.map(r => r._id)] }
      })
        .populate('author', 'name role')
        .populate('category', 'name slug color')
        .sort({ views: -1 })
        .limit(3 - related.length);
      related = [...related, ...filler];
    }

    res.json({ success: true, data: related });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/posts/:slug - Full article deep dive (published articles only)
router.get('/:slug', async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, status: 'published' })
      .populate('author', 'name role bio avatar company email website paperCount socialLinks')
      .populate('category', 'name slug color icon description')
      .populate('tags', 'name slug');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    // Increment views asynchronously
    Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } }).exec();

    // Fetch previous and next article links for navigation matrix
    const prevPost = await Post.findOne({
      status: 'published',
      publishedAt: { $lt: post.publishedAt }
    })
      .select('title slug readingTime category')
      .populate('category', 'name')
      .sort({ publishedAt: -1 });

    const nextPost = await Post.findOne({
      status: 'published',
      publishedAt: { $gt: post.publishedAt }
    })
      .select('title slug readingTime category')
      .populate('category', 'name')
      .sort({ publishedAt: 1 });

    res.json({
      success: true,
      data: post,
      navigation: {
        previous: prevPost,
        next: nextPost
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/posts/:id/like - Like article
router.post('/:id/like', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid article ID' });
    }
    const post = await Post.findOneAndUpdate(
      { _id: req.params.id, status: 'published' },
      { $inc: { likes: 1 } },
      { new: true }
    ).select('likes');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    res.json({ success: true, likes: post.likes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
