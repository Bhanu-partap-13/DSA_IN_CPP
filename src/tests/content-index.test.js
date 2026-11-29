// @vitest-environment node

import { readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import contentIndex from "../data/contentIndex.json";

const projectRoot = path.resolve(import.meta.dirname, "../..");
const publicRoot = path.join(projectRoot, "public");

const byName = (a, b) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });

async function cppFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && path.extname(entry.name).toLowerCase() === ".cpp")
    .map((entry) => entry.name)
    .sort(byName);
}

describe("content index integrity", () => {
  it.each([
    ["Leetcode", "leetcode"],
    ["Problems", "problems"],
    ["codeforces", "codeforces"],
  ])("exposes every %s C++ file", async (directory, indexKey) => {
    const actualFiles = await cppFiles(path.join(publicRoot, directory));
    const indexedFiles = contentIndex[indexKey]
      .filter((fileName) => path.extname(fileName).toLowerCase() === ".cpp")
      .sort(byName);

    expect(indexedFiles).toEqual(actualFiles);
  });

  it("exposes every topic and every topic C++ file", async () => {
    const topicsRoot = path.join(publicRoot, "Topics");
    const topicEntries = await readdir(topicsRoot, { withFileTypes: true });
    const topicNames = topicEntries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort(byName);

    expect(Object.keys(contentIndex.topics).sort(byName)).toEqual(topicNames);

    for (const topicName of topicNames) {
      const actualFiles = await cppFiles(path.join(topicsRoot, topicName));
      const indexedFiles = contentIndex.topics[topicName]
        .filter((fileName) => path.extname(fileName).toLowerCase() === ".cpp")
        .sort(byName);

      expect(indexedFiles, `${topicName} is missing indexed C++ files`).toEqual(actualFiles);
    }
  });
});
