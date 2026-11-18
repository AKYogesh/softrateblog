const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Post = require('../models/Post');

// GET /api/categories - All categories with dynamic article counts
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ featured: -1, name: 1 });

    // Compute live article count for each category
    const categoriesWithCounts = await Promise.all(
      categories.map(async (cat) => {
        const count = await Post.countDocuments({ category: cat._id, status: 'published' });
        return {
          ...cat.toObject(),
          articleCount: count
        };
      })
    );

    res.json({
      success: true,
      data: categoriesWithCounts
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/categories/:slug - Single category with articles
router.get('/:slug', async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    const { page = 1, limit = 9, sort = 'newest' } = req.query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 9;
    const skip = (pageNum - 1) * limitNum;

    let sortOption = { publishedAt: -1 };
    if (sort === 'popular') sortOption = { views: -1 };

    const total = await Post.countDocuments({ category: category._id, status: 'published' });
    const posts = await Post.find({ category: category._id, status: 'published' })
      .populate('author', 'name role avatar company')
      .populate('category', 'name slug color icon')
      .populate('tags', 'name slug')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.json({
      success: true,
      category,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: posts
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
