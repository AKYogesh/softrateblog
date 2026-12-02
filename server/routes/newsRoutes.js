const express = require('express');
const router = express.Router();
const ExternalNews = require('../models/ExternalNews');
const Post = require('../models/Post');
const Category = require('../models/Category');
const Author = require('../models/Author');
const ActivityLog = require('../models/ActivityLog');
const { refreshExternalNews, DEFAULT_SOURCES } = require('../services/rssNewsService');
const { protect, authorize } = require('../middleware/auth');
const { escapeRegex, isValidObjectId } = require('../utils/validators');

router.use(protect, authorize('admin', 'editor'));

// POST /api/admin/news/refresh - Trigger news fetch from legitimate feeds
router.post('/refresh', async (req, res) => {
  try {
    const result = await refreshExternalNews(req.user);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/admin/news - List news items with status filter
router.get('/', async (req, res) => {
  try {
    const { status = 'inbox', search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search && typeof search === 'string' && search.trim()) {
      const term = escapeRegex(search.trim());
      query.$or = [
        { title: { $regex: term, $options: 'i' } },
        { description: { $regex: term, $options: 'i' } },
        { source: { $regex: term, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;
    const skip = (pageNum - 1) * limitNum;

    const [total, items, counts] = await Promise.all([
      ExternalNews.countDocuments(query),
      ExternalNews.find(query).sort({ publishedAt: -1 }).skip(skip).limit(limitNum),
      ExternalNews.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ])
    ]);

    const countMap = { inbox: 0, saved: 0, rejected: 0, converted: 0 };
    counts.forEach(c => { countMap[c._id] = c.count; });

    res.json({
      success: true,
      total,
      counts: countMap,
      sources: DEFAULT_SOURCES,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: items
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/admin/news/:id/status - Change news status (saved / rejected / inbox)
router.put('/:id/status', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid news item ID.' });
    }
    const { status } = req.body;
    if (!['inbox', 'saved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }

    const item = await ExternalNews.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ success: false, message: 'News item not found.' });
    }

    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/admin/news/:id/convert - Convert external research into an editorial draft article
router.post('/:id/convert', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid news item ID.' });
    }
    const newsItem = await ExternalNews.findById(req.params.id);
    if (!newsItem) {
      return res.status(404).json({ success: false, message: 'News item not found.' });
    }

    // Resolve or fallback to default category and author
    let category = await Category.findOne();
    let author = await Author.findOne();

    if (!category || !author) {
      return res.status(400).json({
        success: false,
        message: 'Please ensure at least one Category and one Author exist in the system.'
      });
    }

    // Generate unique slug
    let slug = newsItem.title
      .toLowerCase()
      .trim()
      .replace(/[\s\W-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    slug = `${slug}-${Date.now().toString().slice(-4)}`;

    // Prepare editorial draft with proper attribution
    const initialContent = `
<section id="executive-summary">
  <p class="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant mb-6">
    ${newsItem.description || newsItem.title}
  </p>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    This architectural analysis investigates recent engineering advancements reported by <strong>${newsItem.source}</strong> on ${new Date(newsItem.publishedAt).toLocaleDateString()}.
  </p>
</section>

<section id="architectural-implications">
  <h2 class="font-headline-md text-headline-md text-editorial-navy mt-8 mb-4">Architectural Implications for Enterprise Systems</h2>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    As modern cloud architectures continue to evolve, the patterns highlighted in this research introduce strategic considerations for system reliability, telemetry, and distributed scaling.
  </p>
  <div class="p-6 my-6 rounded-xl bg-surface-container-low border-l-4 border-primary">
    <p class="font-headline-sm text-headline-sm text-editorial-navy italic">
      "Engineering leaders should evaluate these protocols within their existing CI/CD and deployment frameworks."
    </p>
  </div>
</section>

<section id="source-attribution">
  <div class="mt-8 pt-4 border-t border-crisp text-on-surface-variant font-label-md text-label-md">
    <span>Original Attribution: Reported by </span>
    <a href="${newsItem.url}" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline font-body-ui-medium">
      ${newsItem.source} (${newsItem.url})
    </a>
  </div>
</section>
`.trim();

    const newPost = await Post.create({
      title: newsItem.title,
      slug,
      excerpt: newsItem.description ? newsItem.description.slice(0, 160) + '...' : newsItem.title,
      content: initialContent,
      featuredImage: newsItem.imageUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvnvAQD2jhNA9N7aJqaafuQ2DY-hXiulUpnvCUzd-8TR5tAgQIdE6OYnwl4xgGTtiAALSWM_Z0EZpJbR0RGjnTqlGubWt7o3_6l_bcTvt7KUKIgbFHUQ16luOjJEf6Khh8cXWvQiJDydnnziltOjDl5DN6Zq9hs1q5Hrqr8J-Sfush15HkiFZc6tOO4289bciELbklcGfU7BCEVMhey_eExukSkenwVKJ_xeFV80',
      featuredImageCaption: `Attribution: ${newsItem.source}`,
      author: author._id,
      category: category._id,
      status: 'draft',
      readingTime: '5 min read',
      sourceUrl: newsItem.url,
      sourceName: newsItem.source,
      seoTitle: newsItem.title,
      seoDescription: newsItem.description
    });

    // Update news item status to converted
    newsItem.status = 'converted';
    newsItem.convertedPostId = newPost._id;
    await newsItem.save();

    await ActivityLog.create({
      action: 'NEWS_CONVERTED',
      entityType: 'post',
      entityId: newPost._id.toString(),
      title: `Converted news research into draft: ${newPost.title}`,
      details: `Original Source: ${newsItem.source} (${newsItem.url})`,
      user: req.user._id
    });

    res.json({
      success: true,
      message: 'External research converted into editorial draft article.',
      postId: newPost._id,
      slug: newPost.slug
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
