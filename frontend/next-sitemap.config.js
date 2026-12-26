const path = require('path');
const { execSync } = require('child_process');

const today = new Date().toISOString().split('T')[0];

function gitLastModified(relativeFilePath) {
  try {
    const out = execSync(`git log -1 --format=%cd --date=short -- "${relativeFilePath}"`, {
      cwd: __dirname,
    })
      .toString()
      .trim();
    return out || null;
  } catch (e) {
    return null;
  }
}

function maxDate(dates) {
  const valid = dates.filter(Boolean);
  if (valid.length === 0) return today;
  return valid.sort().pop();
}

// Cache so we only shell out to git once per file per build, not once per URL.
const gitDateCache = {};
function cachedGitLastModified(relativeFilePath) {
  if (!(relativeFilePath in gitDateCache)) {
    gitDateCache[relativeFilePath] = gitLastModified(relativeFilePath);
  }
  return gitDateCache[relativeFilePath];
}

let blogDates = null;
function getBlogArticleDate(slug) {
  if (!blogDates) {
    blogDates = {};
    try {
      // eslint-disable-next-line global-require
      const blogData = require('./src/data/blogData.js');
      const posts = blogData.blogPosts || blogData.default || blogData;
      (Array.isArray(posts) ? posts : []).forEach((post) => {
        if (post && post.slug) blogDates[post.slug] = post.date || null;
      });
    } catch (e) {
      blogDates = {};
    }
  }
  return blogDates[slug] || null;
}

const CATEGORY_SLUGS = ['cetinari', 'liscari', 'siblje', 'perene', 'mediteranske', 'zemlja-i-malc', 'ziva-ograda'];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://rasadniktilija.rs',
  generateRobotsTxt: false,
  outDir: './public',
  exclude: ['/api/*'],
  transform: async (config, path_) => {
    let priority = 0.7;
    let changefreq = 'monthly';
    let lastmod;

    if (path_ === '/') {
      priority = 1.0;
      changefreq = 'weekly';
      lastmod = maxDate([
        cachedGitLastModified('src/pages/index.js'),
        cachedGitLastModified('src/locales/sr.json'),
      ]);
    } else if (path_ === '/products' || path_.startsWith('/products/')) {
      priority = path_ === '/products' ? 0.9 : 0.7;
      changefreq = 'weekly';
      lastmod = maxDate([
        cachedGitLastModified('src/pages/products.js'),
        cachedGitLastModified('src/pages/products/[page].js'),
        cachedGitLastModified('src/data/productsData.js'),
      ]);
    } else if (path_ === '/gallery') {
      priority = 0.9;
      changefreq = 'weekly';
      lastmod = cachedGitLastModified('src/pages/gallery.js');
    } else if (path_ === '/veleprodaja-sadnica') {
      priority = 0.8;
      changefreq = 'monthly';
      lastmod = cachedGitLastModified('src/pages/veleprodaja-sadnica.js');
    } else if (path_ === '/about') {
      lastmod = cachedGitLastModified('src/pages/about.js');
    } else if (path_ === '/contact') {
      lastmod = cachedGitLastModified('src/pages/contact.js');
    } else if (path_ === '/blog') {
      priority = 0.8;
      changefreq = 'weekly';
      lastmod = cachedGitLastModified('src/pages/blog/index.js');
    } else if (path_.startsWith('/blog/')) {
      priority = 0.9;
      changefreq = 'yearly';
      const slug = path_.replace('/blog/', '');
      lastmod = getBlogArticleDate(slug) || cachedGitLastModified('src/data/blogData.js');
    } else if (path_ === '/sadnice/tuja-smaragd' || path_ === '/sadnice/lovor-visnja' || path_ === '/sadnice/lejlandi') {
      priority = 0.9;
      changefreq = 'monthly';
      lastmod = cachedGitLastModified('src/data/productsData.js');
    } else if (CATEGORY_SLUGS.map((s) => `/sadnice/${s}`).includes(path_)) {
      // Kategorijske hub-stranice — više prioritet od pojedinačnih proizvoda
      priority = 0.85;
      changefreq = 'weekly';
      lastmod = maxDate([
        cachedGitLastModified('src/data/categoryContent.js'),
        cachedGitLastModified('src/pages/sadnice/[slug].js'),
      ]);
    } else if (path_.startsWith('/sadnice/')) {
      priority = 0.7;
      changefreq = 'monthly';
      lastmod = cachedGitLastModified('src/data/productsData.js');
    } else {
      lastmod = today;
    }

    return {
      loc: path_,
      changefreq,
      priority,
      lastmod: lastmod || today,
    };
  },
};
