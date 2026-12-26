#!/usr/bin/env node
/**
 * SEO audit: crawls every URL in public/sitemap.xml against a running
 * `next start` server and checks status code, H1 count, title/description
 * uniqueness, canonical tag, JSON-LD validity, internal link health, and
 * inbound link counts to a configurable list of priority pages.
 *
 * Usage:
 *   node scripts/seo-audit.js [--base=http://localhost:3000] [--out=scripts/seo-audit-report.json] [--label=pre]
 *
 * Assumes the target server is already running (e.g. `npm run build && npm run start`).
 */

const fs = require('fs');
const path = require('path');

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)=(.*)$/);
    return m ? [m[1], m[2]] : [a.replace(/^--/, ''), true];
  })
);

const BASE = args.base || 'http://localhost:3000';
const OUT = path.resolve(__dirname, args.out || 'seo-audit-report.json');
const LABEL = args.label || 'run';

const PRIORITY_PAGES = [
  '/sadnice/ziva-ograda',
  '/sadnice/lovor-visnja',
  '/sadnice/tuja-smaragd',
  '/sadnice/fotinija-red-robin',
  '/sadnice/katalpa',
  '/sadnice/lejlandi',
];

function readLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function readSitemapUrls() {
  const publicDir = path.resolve(__dirname, '..', 'public');
  const rootXml = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf-8');

  let locs;
  if (/<sitemapindex/i.test(rootXml)) {
    const subSitemapUrls = readLocs(rootXml);
    locs = subSitemapUrls.flatMap((u) => {
      const fileName = path.basename(new URL(u).pathname);
      const subXml = fs.readFileSync(path.join(publicDir, fileName), 'utf-8');
      return readLocs(subXml);
    });
  } else {
    locs = readLocs(rootXml);
  }

  return locs.map((u) => {
    const url = new URL(u);
    return url.pathname === '' ? '/' : url.pathname;
  });
}

function extractAll(re, html) {
  return [...html.matchAll(re)].map((m) => m[1]);
}

async function auditUrl(urlPath, knownPaths) {
  const result = { path: urlPath, status: null, errors: [], warnings: [] };
  let res;
  try {
    res = await fetch(BASE + urlPath, { redirect: 'manual' });
  } catch (e) {
    result.status = 'FETCH_FAILED';
    result.errors.push(`fetch failed: ${e.message}`);
    return result;
  }
  result.status = res.status;

  if (res.status >= 300 && res.status < 400) {
    result.redirectTo = res.headers.get('location');
    return result; // redirects are fine (e.g. tulipanovo-drvo), don't fetch body
  }
  if (res.status !== 200) {
    result.errors.push(`non-200 status: ${res.status}`);
    return result;
  }

  const html = await res.text();

  const h1s = extractAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, html);
  result.h1Count = h1s.length;
  if (h1s.length === 0) result.errors.push('no <h1> found');
  if (h1s.length > 1) result.errors.push(`multiple <h1> found (${h1s.length})`);

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  result.title = titleMatch ? titleMatch[1].trim() : null;
  if (!result.title) result.errors.push('no <title> found');

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)
    || html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  result.description = descMatch ? descMatch[1].trim() : null;
  if (!result.description) result.warnings.push('no meta description found');

  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  result.canonical = canonicalMatch ? canonicalMatch[1].trim() : null;
  if (!result.canonical) {
    result.warnings.push('no canonical link found');
  } else {
    let canonPath;
    try { canonPath = new URL(result.canonical).pathname; } catch { canonPath = result.canonical; }
    if (canonPath !== urlPath && !(urlPath === '/' && canonPath === '')) {
      result.warnings.push(`canonical (${canonPath}) does not match own path`);
    }
  }

  const ldBlocks = extractAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi, html);
  result.jsonLdCount = ldBlocks.length;
  result.jsonLdTypes = [];
  ldBlocks.forEach((block, i) => {
    try {
      const parsed = JSON.parse(block);
      result.jsonLdTypes.push(parsed['@type'] || 'unknown');
    } catch (e) {
      result.errors.push(`invalid JSON-LD block #${i + 1}: ${e.message}`);
    }
  });

  const hrefs = extractAll(/<a\s+[^>]*href=["']([^"']+)["']/gi, html);
  const internalHrefs = hrefs
    .filter((h) => h.startsWith('/') && !h.startsWith('//'))
    .map((h) => h.split('#')[0].split('?')[0])
    .filter((h) => h !== '');
  result.internalLinkCount = internalHrefs.length;

  const broken = internalHrefs.filter((h) => !knownPaths.has(h) && h !== '/');
  if (broken.length) {
    result.warnings.push(`links to paths not in sitemap: ${[...new Set(broken)].join(', ')}`);
  }

  result._internalHrefs = internalHrefs;

  return result;
}

async function main() {
  const urls = readSitemapUrls();
  const knownPaths = new Set(urls);
  console.log(`Loaded ${urls.length} URLs from sitemap.xml`);
  console.log(`Auditing against ${BASE} ...`);

  const results = [];
  for (const u of urls) {
    const r = await auditUrl(u, knownPaths);
    results.push(r);
  }

  // Aggregate: title/description uniqueness
  const titleMap = new Map();
  const descMap = new Map();
  results.forEach((r) => {
    if (r.title) {
      if (!titleMap.has(r.title)) titleMap.set(r.title, []);
      titleMap.get(r.title).push(r.path);
    }
    if (r.description) {
      if (!descMap.has(r.description)) descMap.set(r.description, []);
      descMap.get(r.description).push(r.path);
    }
  });
  const duplicateTitles = [...titleMap.entries()].filter(([, paths]) => paths.length > 1);
  const duplicateDescriptions = [...descMap.entries()].filter(([, paths]) => paths.length > 1);

  // Inbound link counts to priority pages
  const inboundCounts = {};
  PRIORITY_PAGES.forEach((p) => { inboundCounts[p] = []; });
  results.forEach((r) => {
    (r._internalHrefs || []).forEach((href) => {
      if (PRIORITY_PAGES.includes(href) && href !== r.path) {
        inboundCounts[href].push(r.path);
      }
    });
  });

  const summary = {
    label: LABEL,
    timestamp: new Date().toISOString(),
    totalUrls: urls.length,
    statusBreakdown: results.reduce((acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1;
      return acc;
    }, {}),
    pagesWithErrors: results.filter((r) => r.errors.length > 0).map((r) => ({ path: r.path, errors: r.errors })),
    pagesWithWarnings: results.filter((r) => r.warnings.length > 0).map((r) => ({ path: r.path, warnings: r.warnings })),
    duplicateTitles: duplicateTitles.map(([title, paths]) => ({ title, paths })),
    duplicateDescriptions: duplicateDescriptions.map(([desc, paths]) => ({ description: desc, paths })),
    inboundLinkCountsToPriorityPages: Object.fromEntries(
      PRIORITY_PAGES.map((p) => [p, { count: inboundCounts[p].length, from: inboundCounts[p] }])
    ),
  };

  results.forEach((r) => { delete r._internalHrefs; });

  fs.writeFileSync(OUT, JSON.stringify({ summary, results }, null, 2), 'utf-8');

  console.log('\n=== SEO AUDIT SUMMARY (' + LABEL + ') ===');
  console.log('Total URLs:', summary.totalUrls);
  console.log('Status breakdown:', summary.statusBreakdown);
  console.log('Pages with errors:', summary.pagesWithErrors.length);
  console.log('Pages with warnings:', summary.pagesWithWarnings.length);
  console.log('Duplicate titles:', summary.duplicateTitles.length);
  console.log('Duplicate descriptions:', summary.duplicateDescriptions.length);
  console.log('\nInbound links to priority pages:');
  PRIORITY_PAGES.forEach((p) => {
    console.log(`  ${p}: ${inboundCounts[p].length}`);
  });
  console.log(`\nFull report written to ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
