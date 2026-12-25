#!/usr/bin/env node
/**
 * Reusable SEO & Technical Audit Script (GEMINI.md Section 11)
 * Usage:
 *   npm run seo:audit -- --url http://localhost:3000
 *   npm run seo:audit -- --url https://www.vapeshopinnoida.com
 */

const args = process.argv.slice(2);
let baseUrl = process.env.SEO_AUDIT_URL || "http://localhost:3000";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--url" && args[i + 1]) {
    baseUrl = args[i + 1];
    i++;
  } else if (args[i].startsWith("--url=")) {
    baseUrl = args[i].slice("--url=".length);
  }
}
baseUrl = baseUrl.replace(/\/+$/, "");

const EXPECTED_PRODUCTION_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.vapeshopinnoida.com"
).replace(/\/+$/, "");

const results = { pass: [], warn: [], fail: [] };

function record(level, check, detail) {
  results[level].push({ check, detail });
  const tag = level.toUpperCase().padEnd(4);
  console.log(`[${tag}] ${check}: ${detail}`);
}

async function fetchWithTimeout(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, redirect: "follow" });
  } finally {
    clearTimeout(timer);
  }
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function run() {
  console.log(`Running SEO audit against: ${baseUrl}`);
  console.log(`Expected production origin: ${EXPECTED_PRODUCTION_ORIGIN}\n`);

  // 1. Fetch homepage
  let homeRes;
  let html = "";
  try {
    homeRes = await fetchWithTimeout(`${baseUrl}/`);
    const contentType = homeRes.headers.get("content-type") || "";
    if (homeRes.status === 200 && contentType.includes("text/html")) {
      record("pass", "Homepage HTTP & Content-Type", `200 OK (${contentType})`);
    } else {
      record("fail", "Homepage HTTP & Content-Type", `Status ${homeRes.status}, type=${contentType}`);
    }
    const xRobots = homeRes.headers.get("x-robots-tag") || "";
    if (/noindex/i.test(xRobots)) {
      record("fail", "X-Robots-Tag", `Unexpected noindex header: ${xRobots}`);
    } else {
      record("pass", "X-Robots-Tag", "No noindex header on homepage");
    }
    html = await homeRes.text();
  } catch (err) {
    record("fail", "Homepage Fetch", `Could not reach ${baseUrl}/ (${err.message})`);
    printSummaryAndExit();
    return;
  }

  // 2. Title, Description, Canonical, Robots Meta
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  if (title.length >= 20) {
    record("pass", "Title Tag", `"${title}" (${title.length} chars)`);
  } else {
    record("fail", "Title Tag", title ? `Too short: "${title}"` : "Missing <title>");
  }

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const desc = descMatch ? descMatch[1].trim() : "";
  if (desc.length >= 70) {
    record("pass", "Meta Description", `${desc.length} chars`);
  } else {
    record("fail", "Meta Description", desc ? `Too short (${desc.length} chars)` : "Missing meta description");
  }

  const canonMatch =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i);
  const canonical = canonMatch ? canonMatch[1].trim() : "";
  if (!canonical) {
    record("fail", "Canonical URL", "Missing <link rel='canonical'>");
  } else if (/example\.com|localhost/i.test(canonical)) {
    record("fail", "Canonical URL", `Placeholder/local canonical detected: ${canonical}`);
  } else if (canonical.startsWith(EXPECTED_PRODUCTION_ORIGIN)) {
    record("pass", "Canonical URL", canonical);
  } else {
    record("warn", "Canonical URL", `Canonical ${canonical} differs from ${EXPECTED_PRODUCTION_ORIGIN}`);
  }

  const robotsMeta = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i);
  if (robotsMeta && /noindex/i.test(robotsMeta[1])) {
    record("fail", "Meta Robots", `Unexpected noindex in meta robots: ${robotsMeta[1]}`);
  } else {
    record("pass", "Meta Robots", robotsMeta ? robotsMeta[1] : "Indexable (default)");
  }

  // 3. H1, Visible Content, Alt Tags, Duplicate IDs
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length === 1) {
    record("pass", "Primary H1", stripTags(h1Matches[0][1]));
  } else if (h1Matches.length === 0) {
    record("fail", "Primary H1", "No <h1> found in initial HTML");
  } else {
    record("warn", "Primary H1", `Multiple <h1> tags found (${h1Matches.length})`);
  }

  const visibleText = stripTags(html);
  if (visibleText.length >= 500) {
    record("pass", "Initial HTML Content", `${visibleText.length} visible characters in SSR HTML`);
  } else {
    record("warn", "Initial HTML Content", `Low visible text in SSR HTML (${visibleText.length} chars)`);
  }

  const imgTags = [...html.matchAll(/<img\b([^>]*)>/gi)];
  const missingAlt = imgTags.filter((m) => !/\balt\s*=/i.test(m[1]));
  if (missingAlt.length === 0) {
    record("pass", "Image Alt Attributes", `All ${imgTags.length} <img> tags have alt attributes`);
  } else {
    record("fail", "Image Alt Attributes", `${missingAlt.length} <img> tags missing alt attribute`);
  }

  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]);
  const dupIds = [...new Set(ids.filter((id, idx) => ids.indexOf(id) !== idx))];
  if (dupIds.length === 0) {
    record("pass", "Duplicate IDs", "No duplicate element IDs found");
  } else {
    record("warn", "Duplicate IDs", `Duplicate IDs: ${dupIds.slice(0, 10).join(", ")}`);
  }

  // 4. JSON-LD Validation
  const ldMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    record("warn", "JSON-LD Structured Data", "No JSON-LD scripts found on homepage");
  } else {
    let validCount = 0;
    for (let i = 0; i < ldMatches.length; i++) {
      try {
        JSON.parse(ldMatches[i][1]);
        validCount++;
      } catch (e) {
        record("fail", "JSON-LD Structured Data", `Invalid JSON-LD block #${i + 1}: ${e.message}`);
      }
    }
    if (validCount === ldMatches.length) {
      record("pass", "JSON-LD Structured Data", `${validCount} valid JSON-LD block(s) parsed`);
    }
  }

  // 5. robots.txt & sitemap.xml
  try {
    const robotsRes = await fetchWithTimeout(`${baseUrl}/robots.txt`);
    const robotsTxt = await robotsRes.text();
    if (robotsRes.status === 200 && /Sitemap:/i.test(robotsTxt)) {
      record("pass", "robots.txt", "200 OK with Sitemap directive");
    } else {
      record("fail", "robots.txt", `Status ${robotsRes.status}, missing Sitemap or error`);
    }
  } catch (err) {
    record("fail", "robots.txt", err.message);
  }

  let sitemapUrls = [];
  try {
    const smRes = await fetchWithTimeout(`${baseUrl}/sitemap.xml`);
    const smTxt = await smRes.text();
    sitemapUrls = [...smTxt.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
    const badEntries = sitemapUrls.filter((u) => /example\.com|localhost|#/i.test(u));
    if (smRes.status === 200 && sitemapUrls.length > 0 && badEntries.length === 0) {
      record("pass", "sitemap.xml", `200 OK with ${sitemapUrls.length} valid URLs`);
    } else {
      record("fail", "sitemap.xml", `Status ${smRes.status}, urls=${sitemapUrls.length}, bad=${badEntries.length}`);
    }
  } catch (err) {
    record("fail", "sitemap.xml", err.message);
  }

  // 6. Bounded Internal Link Sample Check (up to 15 unique internal routes)
  const hrefs = [...html.matchAll(/href=["'](\/[^"'#?]*)/gi)].map((m) => m[1]);
  const uniqueInternal = [...new Set(hrefs)].slice(0, 15);
  let broken = [];
  for (const path of uniqueInternal) {
    try {
      const r = await fetchWithTimeout(`${baseUrl}${path}`, 6000);
      if (r.status >= 400) broken.push(`${path} (${r.status})`);
    } catch {
      broken.push(`${path} (timeout/error)`);
    }
  }
  if (broken.length === 0) {
    record("pass", "Internal Links Sample", `Checked ${uniqueInternal.length} internal routes, all < 400`);
  } else {
    record("fail", "Internal Links Sample", `Broken routes: ${broken.join(", ")}`);
  }

  printSummaryAndExit();
}

function printSummaryAndExit() {
  console.log("\n=== SEO Audit Summary ===");
  console.log(`PASS: ${results.pass.length} | WARN: ${results.warn.length} | FAIL: ${results.fail.length}`);
  if (results.fail.length > 0) {
    process.exit(1);
  }
}

run();
