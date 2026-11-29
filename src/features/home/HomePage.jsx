import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaBookOpen,
  FaCheckCircle,
  FaCode,
  FaCompass,
  FaLayerGroup,
  FaLaptopCode,
  FaNetworkWired,
  FaPlay,
  FaProjectDiagram,
  FaTerminal,
} from "react-icons/fa";
import contentIndex from "../../data/contentIndex.json";
import { DayCard } from "../curriculum/components/DayCard";
import LearningMarquee from "./components/LearningMarquee";
import { Badge } from "../../components/ui/badge";
import { buttonVariants } from "../../components/ui/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";
import { cn } from "../../lib/utils";

const days = Array.from({ length: 30 }, (_, index) => index + 1);
const sumFiles = (groups = {}) =>
  Object.values(groups).reduce((total, files) => total + files.length, 0);

const moveCtaSpotlight = (event) => {
  if (event.pointerType && event.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  event.currentTarget.style.setProperty("--spotlight-opacity", "1");
};

const hideCtaSpotlight = (event) => {
  event.currentTarget.style.setProperty("--spotlight-opacity", "0");
};

const Home = () => {
  const curriculumRef = useRef(null);
  const dayFileCount = sumFiles(contentIndex.days);
  const topicFileCount = sumFiles(contentIndex.topics);
  const totalLibraryFiles =
    dayFileCount +
    topicFileCount +
    contentIndex.leetcode.length +
    contentIndex.problems.length +
    contentIndex.codeforces.length +
    sumFiles(contentIndex.oops);

  const tracks = [
    {
      path: "/all-topics",
      title: "Data structures",
      description: "Arrays, trees, graphs, heaps, queues, sorting, and search patterns.",
      icon: FaLayerGroup,
      count: `${topicFileCount} examples`,
      accent: "text-blue-600 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-300",
    },
    {
      path: "/leetcode",
      title: "LeetCode lab",
      description: "Study practical problem-solving patterns through readable C++ solutions.",
      icon: FaLaptopCode,
      count: `${contentIndex.leetcode.length} solutions`,
      accent: "text-orange-600 bg-orange-50 dark:bg-orange-500/10 dark:text-orange-300",
    },
    {
      path: "/codeforces",
      title: "Codeforces",
      description: "Build contest fluency with focused implementations and techniques.",
      icon: FaProjectDiagram,
      count: `${contentIndex.codeforces.length} solutions`,
      accent: "text-cyan-600 bg-cyan-50 dark:bg-cyan-500/10 dark:text-cyan-300",
    },
    {
      path: "/oops",
      title: "Object-oriented C++",
      description: "Classes, inheritance, polymorphism, abstraction, and exceptions.",
      icon: FaNetworkWired,
      count: `${Object.keys(contentIndex.oops).length} lectures`,
      accent: "text-violet-600 bg-violet-50 dark:bg-violet-500/10 dark:text-violet-300",
    },
    {
      path: "/problems",
      title: "Practice set",
      description: "A curated space for strengthening concepts through complete problems.",
      icon: FaBookOpen,
      count: `${contentIndex.problems.length} challenges`,
      accent: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-300",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="relative border-b border-slate-200/80 dark:border-slate-800">
        <div className="hero-grid absolute inset-0 opacity-70 dark:opacity-30" />
        <div className="hero-glow absolute inset-x-0 top-0 mx-auto h-[520px] max-w-5xl" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-20 sm:px-6 md:pb-28 md:pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Badge variant="violet" className="gap-2 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              The Loopcraft learning path
            </Badge>
            <h1 className="mt-7 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Build C++ fluency.
              <span className="mt-2 block font-medium text-slate-400 dark:text-slate-500">
                One focused day at a time.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              A practical 30-day path from fundamentals to object-oriented programming, backed by
              DSA examples and competitive programming solutions.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/day/01" className={buttonVariants({ size: "lg", variant: "accent" })}>
                <FaPlay className="text-xs" />
                Start day one
              </Link>
              <a
                href="#curriculum"
                className={buttonVariants({ size: "lg", variant: "secondary" })}
              >
                <FaCompass />
                Explore the roadmap
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
              {["Free and open source", "Learn at your pace", "Real C++ examples"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <FaCheckCircle className="text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -inset-8 rounded-full bg-violet-500/10 blur-3xl" />
            <Card className="relative overflow-hidden rounded-3xl border-slate-200 bg-white/90 shadow-2xl shadow-slate-900/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 dark:shadow-black/30">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs text-slate-400">learning-path.cpp</span>
                <FaTerminal className="text-slate-400" />
              </div>
              <CardContent className="space-y-6 p-5 sm:p-7">
                <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-300 shadow-inner dark:border-slate-700">
                  <div>
                    <span className="text-violet-400">#include</span>{" "}
                    <span className="text-emerald-300">&lt;curiosity&gt;</span>
                  </div>
                  <div className="mt-3">
                    <span className="text-cyan-300">int</span>{" "}
                    <span className="text-blue-300">main</span>() &#123;
                  </div>
                  <div className="pl-5">
                    <span className="text-cyan-300">auto</span> progress = practice.
                    <span className="text-amber-300">daily</span>();
                  </div>
                  <div className="pl-5 text-slate-500">{"// small steps, strong foundations"}</div>
                  <div className="pl-5">
                    <span className="text-violet-300">return</span> progress;
                  </div>
                  <div>&#125;</div>
                </div>
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        30-day curriculum
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        A complete path, ready when you are
                      </p>
                    </div>
                    <Badge variant="success">30 / 30 ready</Badge>
                  </div>
                  <Progress
                    value={100}
                    indicatorClassName="bg-gradient-to-r from-violet-600 to-blue-500"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    [dayFileCount, "lesson files"],
                    [Object.keys(contentIndex.topics).length, "DSA topics"],
                    [totalLibraryFiles, "total resources"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <p className="text-xl font-bold tracking-tight">{value}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <LearningMarquee />

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge>Explore the library</Badge>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Everything you need to move from syntax to solutions.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Choose a focused track or move through the full curriculum in order. Every section opens
            directly into readable source code.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {tracks.map((track, index) => {
            const Icon = track.icon;
            return (
              <Link
                key={track.path}
                to={track.path}
                className={cn("group block", index < 2 ? "lg:col-span-3" : "lg:col-span-2")}
              >
                <Card className="h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:border-slate-300 group-hover:shadow-lg group-hover:shadow-slate-900/5 dark:group-hover:border-slate-700">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-xl",
                          track.accent
                        )}
                      >
                        <Icon />
                      </span>
                      <Badge>{track.count}</Badge>
                    </div>
                    <CardTitle className="pt-4 text-xl">{track.title}</CardTitle>
                    <CardDescription className="text-base">{track.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        id="curriculum"
        ref={curriculumRef}
        className="border-y border-slate-200 bg-slate-50/80 py-24 dark:border-slate-800 dark:bg-slate-900/35"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Badge variant="violet">The curriculum</Badge>
              <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                Thirty days. A stronger foundation.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
                Start with streams and data types, then progress through pointers, classes,
                inheritance, templates, exceptions, and the STL.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-medium text-slate-500 dark:text-slate-400">
              <FaCode />
              {dayFileCount} lesson files
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {days.map((day) => (
              <DayCard
                key={day}
                day={day}
                exampleCount={
                  contentIndex.days?.[`Day${day.toString().padStart(2, "0")}`]?.filter((file) =>
                    file.toLowerCase().endsWith(".cpp")
                  ).length ?? 0
                }
                hasContent={Boolean(
                  contentIndex.days?.[`Day${day.toString().padStart(2, "0")}`]?.length
                )}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center text-white shadow-2xl shadow-violet-500/10 sm:px-12 sm:py-20 dark:border dark:border-slate-800"
          onPointerMove={moveCtaSpotlight}
          onPointerLeave={hideCtaSpotlight}
          style={{ "--spotlight-opacity": 0 }}
        >
          <div className="cta-grid absolute inset-0 opacity-25" />
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/30 blur-3xl" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: "var(--spotlight-opacity)",
              background:
                "radial-gradient(240px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(255,255,255,0.12), transparent 70%), radial-gradient(520px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(124,58,237,0.34), transparent 65%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <Badge className="border-white/15 bg-white/10 text-white">
              Your next commit starts here
            </Badge>
            <h2 className="mt-6 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
              Turn curiosity into consistency.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Open the first lesson, run the examples, and make the code your own.
            </p>
            <Link
              to="/day/01"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 bg-white text-slate-950 hover:bg-slate-100"
              )}
            >
              <FaPlay className="text-xs" />
              Begin the curriculum
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
