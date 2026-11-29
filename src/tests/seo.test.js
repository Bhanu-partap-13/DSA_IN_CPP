// @vitest-environment node

import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SITE_URL } from "../config/site";
import contentIndex from "../data/contentIndex.json";
import { getLeetcodeProblemMetadata } from "../features/solutions/data/leetcodeMetadata";

const projectRoot = path.resolve(import.meta.dirname, "../..");

describe("SEO discovery files", () => {
  const problems = contentIndex.leetcode
    .filter((fileName) => fileName.toLowerCase().endsWith(".cpp"))
    .map(getLeetcodeProblemMetadata);

  it("provides unique, descriptive URLs for every LeetCode solution", () => {
    expect(problems).toHaveLength(44);
    expect(new Set(problems.map((problem) => problem.seoSlug)).size).toBe(problems.length);

    for (const problem of problems) {
      expect(problem.title.length).toBeGreaterThan(2);
      expect(problem.summary).toContain(problem.title);
      expect(problem.topics.length).toBeGreaterThan(0);
    }
  });

  it("lists every LeetCode solution in the sitemap and llms file", async () => {
    const [sitemap, llms] = await Promise.all([
      readFile(path.join(projectRoot, "public", "sitemap.xml"), "utf8"),
      readFile(path.join(projectRoot, "public", "llms.txt"), "utf8"),
    ]);

    for (const problem of problems) {
      const url = `${SITE_URL}/leetcode/${problem.seoSlug}`;
      expect(sitemap).toContain(url);
      expect(llms).toContain(url);
    }
  });

  it("publishes a crawler policy with the sitemap location", async () => {
    const robots = await readFile(path.join(projectRoot, "public", "robots.txt"), "utf8");
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
