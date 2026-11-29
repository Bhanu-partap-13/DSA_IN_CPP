import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../src/config/site.js";
import { getLeetcodeProblemMetadata } from "../src/features/solutions/data/leetcodeMetadata.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");
const contentIndexPath = path.join(projectRoot, "src", "data", "contentIndex.json");

const xmlEscape = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const routeUrl = (route) => `${SITE_URL}${route}`;

async function generateSeoFiles() {
  const contentIndex = JSON.parse(await fs.readFile(contentIndexPath, "utf8"));
  const leetcodeProblems = contentIndex.leetcode
    .filter((fileName) => fileName.toLowerCase().endsWith(".cpp"))
    .map(getLeetcodeProblemMetadata);

  const routes = [
    ["/", "1.0", "weekly"],
    ["/all-topics", "0.9", "weekly"],
    ["/leetcode", "0.9", "weekly"],
    ["/codeforces", "0.8", "weekly"],
    ["/oops", "0.8", "monthly"],
    ["/problems", "0.8", "weekly"],
    ...Object.keys(contentIndex.days).map((folder) => [
      `/day/${folder.replace("Day", "")}`,
      "0.7",
      "monthly",
    ]),
    ...Object.keys(contentIndex.topics).map((topic) => [
      `/topics/${encodeURIComponent(topic)}`,
      "0.8",
      "monthly",
    ]),
    ...Object.keys(contentIndex.oops).map((lecture) => [
      `/oops/${encodeURIComponent(lecture)}`,
      "0.7",
      "monthly",
    ]),
    ...leetcodeProblems.map((problem) => [`/leetcode/${problem.seoSlug}`, "0.8", "monthly"]),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    ([route, priority, changefreq]) => `  <url>
    <loc>${xmlEscape(routeUrl(route))}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  const llms = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Loopcraft is an open C++ learning resource created by Bhanu Partap. It contains a 30-day curriculum, data-structure examples, object-oriented programming lectures, and readable competitive-programming solutions.

## Primary sections

- [C++ curriculum](${SITE_URL}/#curriculum): Thirty structured learning days with source examples.
- [Data structures and algorithms](${SITE_URL}/all-topics): Topic-organized C++ implementations.
- [LeetCode C++ solutions](${SITE_URL}/leetcode): Searchable solution library with individual canonical pages.
- [Codeforces solutions](${SITE_URL}/codeforces): Competitive-programming implementations.
- [Object-oriented C++ lectures](${SITE_URL}/oops): Classes, inheritance, polymorphism, and related concepts.

## LeetCode solution pages

${leetcodeProblems
  .map(
    (problem) =>
      `- [${problem.number ? `LeetCode ${problem.number}: ` : ""}${problem.title}](${SITE_URL}/leetcode/${problem.seoSlug}): ${problem.difficulty}; ${problem.topics.join(", ")}.`
  )
  .join("\n")}

## Attribution

- Author: [Bhanu Partap](https://github.com/Bhanu-partap-13)
- Source repository: [DSA_IN_CPP](https://github.com/Bhanu-partap-13/DSA_IN_CPP)
- License: MIT
`;

  await Promise.all([
    fs.writeFile(path.join(publicDir, "sitemap.xml"), sitemap, "utf8"),
    fs.writeFile(path.join(publicDir, "robots.txt"), robots, "utf8"),
    fs.writeFile(path.join(publicDir, "llms.txt"), llms, "utf8"),
  ]);

  console.log(`Generated sitemap.xml with ${routes.length} URLs, robots.txt, and llms.txt`);
}

generateSeoFiles().catch((error) => {
  console.error("Failed to generate SEO files:", error);
  process.exitCode = 1;
});
