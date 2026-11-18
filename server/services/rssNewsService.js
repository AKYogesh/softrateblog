const Parser = require('rss-parser');
const ExternalNews = require('../models/ExternalNews');
const ActivityLog = require('../models/ActivityLog');

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) TechPulse/1.0 NewsCrawler'
  },
  customFields: {
    item: [
      ['media:content', 'mediaContent'],
      ['enclosure', 'enclosure'],
      ['content:encoded', 'contentEncoded']
    ]
  }
});

const DEFAULT_SOURCES = [
  {
    name: 'Google News — Technology',
    url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-US&gl=US&ceid=US:en',
    category: 'Technology'
  },
  {
    name: 'AWS Architecture & Updates',
    url: 'https://aws.amazon.com/about-aws/whats-new/recent/feed/',
    category: 'Cloud Computing'
  },
  {
    name: 'GitHub Engineering Blog',
    url: 'https://github.blog/feed/',
    category: 'DevOps & Engineering'
  },
  {
    name: 'Microsoft Developer Blog',
    url: 'https://devblogs.microsoft.com/feed/',
    category: 'Software Engineering'
  }
];

// Helper to extract image thumbnail if available
const extractImage = (item) => {
  if (item.enclosure && item.enclosure.url && item.enclosure.type?.includes('image')) {
    return item.enclosure.url;
  }
  if (item.mediaContent && item.mediaContent.$ && item.mediaContent.$.url) {
    return item.mediaContent.$.url;
  }
  if (item.content || item.contentEncoded) {
    const raw = item.contentEncoded || item.content;
    const match = raw.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (match && match[1]) {
      return match[1];
    }
  }
  return '';
};

// Clean HTML tags from RSS description
const cleanDescription = (html) => {
  if (!html) return '';
  return html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 300);
};

const refreshExternalNews = async (user = null) => {
  let totalFetched = 0;
  let newAdded = 0;
  let duplicates = 0;
  const errors = [];

  for (const src of DEFAULT_SOURCES) {
    try {
      const feed = await parser.parseURL(src.url);
      if (!feed || !feed.items) continue;

      totalFetched += feed.items.length;

      for (const item of feed.items.slice(0, 15)) {
        const canonicalUrl = item.link || item.guid;
        if (!canonicalUrl) continue;

        const exists = await ExternalNews.findOne({ url: canonicalUrl });
        if (exists) {
          duplicates++;
          continue;
        }

        const imageUrl = extractImage(item);
        const description = cleanDescription(item.contentSnippet || item.summary || item.content || '');

        await ExternalNews.create({
          title: item.title ? item.title.trim() : 'Untitled Technology Dispatch',
          url: canonicalUrl,
          source: src.name,
          category: src.category,
          description: description,
          imageUrl: imageUrl,
          publishedAt: item.isoDate ? new Date(item.isoDate) : (item.pubDate ? new Date(item.pubDate) : new Date()),
          guid: item.guid || canonicalUrl,
          status: 'inbox'
        });

        newAdded++;
      }
    } catch (err) {
      errors.push({ source: src.name, error: err.message });
      console.warn(`[NewsCrawler] Warning parsing ${src.name}: ${err.message}`);
    }
  }

  // Log activity
  try {
    await ActivityLog.create({
      action: 'NEWS_REFRESHED',
      entityType: 'news',
      title: `Discovered ${newAdded} new technology dispatches`,
      details: `Processed ${totalFetched} items across ${DEFAULT_SOURCES.length} feeds. New: ${newAdded}, Duplicates: ${duplicates}.`,
      user: user ? user._id : null
    });
  } catch (logErr) {
    // Non-blocking log failure
  }

  return {
    success: true,
    totalFetched,
    newAdded,
    duplicates,
    errors,
    timestamp: new Date()
  };
};

module.exports = { refreshExternalNews, DEFAULT_SOURCES };
