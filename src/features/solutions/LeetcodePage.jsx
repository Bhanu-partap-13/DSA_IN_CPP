import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiAward, FiCode, FiExternalLink, FiSearch } from "react-icons/fi";
import CodeBlock from "../../components/common/CodeBlock";
import Seo from "../../components/seo/Seo";
import { Input } from "../../components/ui/input";
import { ScrollArea } from "../../components/ui/scroll-area";
import { AUTHOR, SITE_NAME, SITE_URL, absoluteUrl } from "../../config/site";
import contentIndex from "../../data/contentIndex.json";
import { getLeetcodeProblemMetadata } from "./data/leetcodeMetadata";

const getDifficultyColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case "easy":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300";
    case "medium":
      return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300";
    case "hard":
      return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300";
    default:
      return "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300";
  }
};

const Leetcode = () => {
  const { solutionSlug } = useParams();
  const [fileContent, setFileContent] = useState("");
  const [loadingCode, setLoadingCode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const problems = useMemo(
    () =>
      (contentIndex?.leetcode || [])
        .filter((fileName) => fileName.toLowerCase().endsWith(".cpp"))
        .map(getLeetcodeProblemMetadata)
        .sort((a, b) => {
          if (a.number && b.number) return Number(a.number) - Number(b.number);
          if (a.number) return -1;
          if (b.number) return 1;
          return a.title.localeCompare(b.title);
        }),
    []
  );

  const selectedProblem = useMemo(() => {
    if (!solutionSlug) return problems[0] || null;
    return problems.find((problem) => problem.seoSlug === solutionSlug) || null;
  }, [problems, solutionSlug]);

  const filteredProblems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return problems;

    return problems.filter(
      (problem) =>
        problem.key.toLowerCase().includes(normalizedQuery) ||
        problem.title.toLowerCase().includes(normalizedQuery) ||
        problem.topics.some((topic) => topic.toLowerCase().includes(normalizedQuery))
    );
  }, [problems, searchQuery]);

  useEffect(() => {
    if (!selectedProblem) {
      setFileContent("");
      return undefined;
    }

    const controller = new AbortController();
    const loadFileContent = async () => {
      try {
        setLoadingCode(true);
        const response = await fetch(`/Leetcode/${selectedProblem.file}`, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setFileContent(await response.text());
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error loading file content:", error);
          setFileContent(`// Unable to load ${selectedProblem.file}`);
        }
      } finally {
        if (!controller.signal.aborted) setLoadingCode(false);
      }
    };

    loadFileContent();
    return () => controller.abort();
  }, [selectedProblem]);

  const isDetailPage = Boolean(solutionSlug && selectedProblem);
  const canonicalPath = isDetailPage ? `/leetcode/${selectedProblem.seoSlug}` : "/leetcode";
  const seoTitle = isDetailPage
    ? `${selectedProblem.number ? `LeetCode ${selectedProblem.number}: ` : ""}${selectedProblem.title} C++ Solution`
    : "LeetCode C++ Solutions by Topic";
  const seoDescription = isDetailPage
    ? `Readable C++ solution for ${selectedProblem.title}. Review the complete implementation and the ${selectedProblem.topics.join(", ")} patterns used to solve it.`
    : `Browse ${problems.length} readable LeetCode solutions in C++, organized by problem number and algorithm topic.`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LeetCode C++ Solutions",
    description: seoDescription,
    url: absoluteUrl("/leetcode"),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: problems.length,
      itemListElement: problems.map((problem, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: problem.title,
        url: absoluteUrl(`/leetcode/${problem.seoSlug}`),
      })),
    },
  };

  const detailSchemas = selectedProblem
    ? [
        {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: seoTitle,
          description: seoDescription,
          url: absoluteUrl(canonicalPath),
          mainEntityOfPage: absoluteUrl(canonicalPath),
          author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          about: selectedProblem.topics.map((topic) => ({ "@type": "Thing", name: topic })),
          educationalLevel: selectedProblem.difficulty,
          inLanguage: "en",
        },
        {
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: `${selectedProblem.title} C++ Solution`,
          description: selectedProblem.summary,
          codeRepository: "https://github.com/Bhanu-partap-13/DSA_IN_CPP",
          programmingLanguage: { "@type": "ComputerLanguage", name: "C++" },
          runtimePlatform: "Standard C++ compiler",
          url: absoluteUrl(canonicalPath),
          author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            {
              "@type": "ListItem",
              position: 2,
              name: "LeetCode Solutions",
              item: absoluteUrl("/leetcode"),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: selectedProblem.title,
              item: absoluteUrl(canonicalPath),
            },
          ],
        },
      ]
    : [];

  if (solutionSlug && !selectedProblem) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-20 text-center dark:bg-slate-950">
        <Seo
          title="Solution not found"
          description="The requested C++ solution could not be found. Browse all available LeetCode solutions on Loopcraft."
          path="/leetcode"
          noIndex
        />
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">
          Solution not found
        </h1>
        <Link className="mt-5 inline-flex font-semibold text-violet-600" to="/leetcode">
          Browse all LeetCode solutions
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={canonicalPath}
        type={isDetailPage ? "article" : "website"}
        structuredData={isDetailPage ? detailSchemas : collectionSchema}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {isDetailPage && (
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-violet-600 dark:hover:text-violet-300">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/leetcode" className="hover:text-violet-600 dark:hover:text-violet-300">
              LeetCode
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-700 dark:text-slate-200">{selectedProblem.title}</span>
          </nav>
        )}

        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-2xl text-white shadow-xl shadow-violet-500/20">
            <FiCode />
          </div>
          <h1 className="mx-auto max-w-4xl text-3xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white md:text-4xl">
            {isDetailPage ? seoTitle : "LeetCode C++ Solutions"}
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {isDetailPage ? selectedProblem.summary : `${problems.length} problems solved in C++`}
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-950 dark:text-white">
                <FiAward className="text-violet-500" /> Solutions
              </h2>
              <div className="relative mb-3">
                <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search title or topic..."
                  aria-label="Search LeetCode solutions"
                  className="pl-9"
                />
              </div>
              <ScrollArea className="h-[calc(100vh-290px)] min-h-80 pr-3">
                <div className="space-y-2">
                  {filteredProblems.map((problem) => (
                    <Link
                      key={problem.key}
                      to={`/leetcode/${problem.seoSlug}`}
                      aria-current={selectedProblem?.key === problem.key ? "page" : undefined}
                      className={`block rounded-lg border px-3 py-3 text-left text-sm transition-all duration-200 ${
                        selectedProblem?.key === problem.key
                          ? "border-violet-200 bg-violet-50 font-medium text-violet-700 shadow-sm dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
                          : "border-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold">
                          {problem.number ? `#${problem.number}` : "Practice"}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-xs ${getDifficultyColor(problem.difficulty)}`}
                        >
                          {problem.difficulty}
                        </span>
                      </div>
                      <span className="line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                        {problem.title}
                      </span>
                    </Link>
                  ))}
                  {filteredProblems.length === 0 && (
                    <p className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                      No matching solutions.
                    </p>
                  )}
                </div>
              </ScrollArea>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 lg:col-span-3"
          >
            <article className="rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-50 to-indigo-50/60 p-6 dark:border-violet-500/20 dark:from-violet-500/10 dark:to-indigo-500/[0.06]">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">
                Quick answer
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-slate-950 dark:text-white">
                Solution overview
              </h2>
              <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
                {selectedProblem.summary}
              </p>
              <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/70 bg-white/70 p-3 dark:border-white/[0.06] dark:bg-slate-950/40">
                  <dt className="text-xs font-medium text-slate-500">Difficulty</dt>
                  <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {selectedProblem.difficulty}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/70 bg-white/70 p-3 dark:border-white/[0.06] dark:bg-slate-950/40 sm:col-span-2">
                  <dt className="text-xs font-medium text-slate-500">Primary patterns</dt>
                  <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {selectedProblem.topics.join(" · ")}
                  </dd>
                </div>
              </dl>
            </article>

            <section
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              aria-labelledby="solution-code-title"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2
                    id="solution-code-title"
                    className="text-xl font-semibold text-slate-950 dark:text-white"
                  >
                    C++ implementation
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {selectedProblem.file}
                  </p>
                </div>
                <motion.a
                  href={
                    selectedProblem.number
                      ? `https://leetcode.com/problems/${selectedProblem.slug}/`
                      : `https://leetcode.com/problemset/?search=${encodeURIComponent(selectedProblem.title)}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-violet-500/15 transition-shadow hover:shadow-xl"
                >
                  <FiExternalLink /> View problem
                </motion.a>
              </div>

              {loadingCode ? (
                <div className="py-20 text-center text-sm text-slate-500">Loading solution…</div>
              ) : fileContent ? (
                <CodeBlock code={fileContent} language="cpp" fileName={selectedProblem.file} />
              ) : (
                <div className="py-12 text-center text-slate-500 dark:text-slate-400">
                  Solution source is unavailable.
                </div>
              )}
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Leetcode;
