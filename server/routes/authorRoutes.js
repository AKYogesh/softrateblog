const express = require('express');
const router = express.Router();
const Author = require('../models/Author');
const Post = require('../models/Post');

// GET /api/authors
router.get('/', async (req, res) => {
  try {
    const authors = await Author.find().sort({ name: 1 });
    res.json({ success: true, data: authors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/authors/:slug
router.get('/:slug', async (req, res) => {
  try {
    const author = await Author.findOne({ slug: req.params.slug });
    if (!author) {
      return res.status(404).json({ success: false, message: 'Author not found' });
    }

    const posts = await Post.find({ author: author._id, status: 'published' })
      .populate('category', 'name slug color')
      .sort({ publishedAt: -1 });

    res.json({
      success: true,
      author,
      data: posts
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
