import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGithub, FaMoon, FaSun } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { useTheme } from "../contexts/ThemeContext";
import { Button, buttonVariants } from "./ui/button";
import { cn } from "../lib/utils";

const navLinks = [
  { path: "/all-topics", label: "Topics" },
  { path: "/leetcode", label: "LeetCode" },
  { path: "/codeforces", label: "Codeforces" },
  { path: "/oops", label: "OOP" },
  { path: "/problems", label: "Practice" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="30 Days of C++ home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 font-mono text-xs font-bold text-white shadow-sm transition-transform group-hover:scale-105 dark:bg-white dark:text-slate-950">
            C+
          </span>
          <span className="text-sm font-bold tracking-[-0.02em] text-slate-950 dark:text-white sm:text-base">
            30 Days of C++
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                isActive(link.path) &&
                  "bg-slate-100 text-slate-950 dark:bg-slate-800 dark:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle color theme">
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </Button>
          <a
            href="https://github.com/Bhanu-partap-13/30-Days-Of-CPP"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            <FaGithub /> GitHub
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle color theme">
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
                  isActive(link.path) &&
                    "bg-slate-100 text-slate-950 dark:bg-slate-800 dark:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/Bhanu-partap-13/30-Days-Of-CPP"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-3 text-sm font-semibold dark:border-slate-800"
            >
              <FaGithub /> View on GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
