import React from "react";
import { render, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../app/providers/ThemeProvider";
import LeetcodePage from "../features/solutions/LeetcodePage";

describe("LeetCode solution metadata", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("publishes a unique canonical and structured data for a solution", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, text: async () => "int main() { return 0; }" })
    );

    render(
      <HelmetProvider>
        <ThemeProvider>
          <MemoryRouter initialEntries={["/leetcode/33-search-in-rotated-sorted-array"]}>
            <Routes>
              <Route path="/leetcode/:solutionSlug" element={<LeetcodePage />} />
            </Routes>
          </MemoryRouter>
        </ThemeProvider>
      </HelmetProvider>
    );

    await waitFor(() => {
      expect(document.title).toContain("LeetCode 33: Search in Rotated Sorted Array");
    });

    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://loopcraft-cpp.vercel.app/leetcode/33-search-in-rotated-sorted-array"
    );

    const schemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
      .map((script) => script.textContent)
      .join(" ");

    expect(schemas).toContain('"TechArticle"');
    expect(schemas).toContain('"SoftwareSourceCode"');
    expect(schemas).toContain('"BreadcrumbList"');
  });
});
