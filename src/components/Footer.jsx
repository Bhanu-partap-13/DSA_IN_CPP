import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Badge } from "./ui/badge";

const Footer = () => {
  const links = [
    { label: "Curriculum", to: "/" },
    { label: "Topics", to: "/all-topics" },
    { label: "LeetCode", to: "/leetcode" },
    { label: "Codeforces", to: "/codeforces" },
    { label: "OOP", to: "/oops" },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.35fr_0.65fr_0.65fr]">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 font-mono text-xs font-bold text-white dark:bg-white dark:text-slate-950">
                C+
              </span>
              <span className="font-bold tracking-tight text-slate-950 dark:text-white">
                30 Days of C++
              </span>
            </div>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              A practical, open-source learning path for building durable C++ fundamentals and
              stronger problem-solving habits.
            </p>
            <Badge variant="success" className="mt-5">
              All 30 days available
            </Badge>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-950 dark:text-white">Explore</p>
            <div className="mt-4 grid gap-3">
              {links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-sm text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-950 dark:text-white">Connect</p>
            <div className="mt-4 flex gap-2">
              {[
                [FaGithub, "GitHub", "https://github.com/Bhanu-partap-13"],
                [FaLinkedinIn, "LinkedIn", "https://www.linkedin.com/in/bhanu-partap-a49084274/"],
                [FaTwitter, "Twitter", "https://twitter.com/bhanupartap59"],
              ].map(([Icon, label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 dark:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Bhanu Partap. Built for learning in public.</p>
          <a
            href="https://github.com/Bhanu-partap-13/30-Days-Of-CPP/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-950 dark:hover:text-white"
          >
            MIT License
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
