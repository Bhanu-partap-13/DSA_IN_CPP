import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGithub, FaMoon, FaSun } from "react-icons/fa";
import { FiBookOpen, FiCode, FiLayers, FiTarget, FiTerminal } from "react-icons/fi";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { buttonVariants } from "../ui/button-variants";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

const navLinks = [
  { path: "/all-topics", label: "Topics", icon: FiLayers },
  { path: "/leetcode", label: "LeetCode", icon: FiCode },
  { path: "/codeforces", label: "Codeforces", icon: FiTerminal },
  { path: "/oops", label: "OOP", icon: FiBookOpen },
  { path: "/problems", label: "Practice", icon: FiTarget },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMenuOpen]);

  return (
    <TooltipProvider delayDuration={250}>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
        <div
          className={cn(
            "mx-auto max-w-7xl rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-2xl transition-all duration-300 dark:border-white/[0.09] dark:bg-slate-950/75",
            isScrolled
              ? "shadow-xl shadow-slate-950/[0.08] dark:shadow-black/30"
              : "shadow-sm shadow-slate-950/[0.03]"
          )}
        >
          <div className="flex h-14 items-center justify-between px-3 sm:px-4 lg:px-5">
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-3"
              aria-label="30 Days of C++ home"
            >
              <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-600 font-mono text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition-transform duration-200 group-hover:scale-105">
                <span className="absolute inset-px rounded-[0.68rem] border border-white/15" />
                <span className="relative">C+</span>
              </span>
              <span className="hidden sm:block">
                <span className="block text-sm font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                  30 Days of C++
                </span>
                <span className="block text-[0.66rem] font-medium tracking-wide text-slate-400 dark:text-slate-500">
                  LEARN · PRACTICE · BUILD
                </span>
              </span>
            </Link>

            <nav
              className="hidden items-center gap-1 rounded-xl border border-slate-200/70 bg-slate-100/70 p-1 dark:border-white/[0.07] dark:bg-white/[0.04] lg:flex"
              aria-label="Primary navigation"
            >
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  aria-current={isActive(path) ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-all duration-200",
                    isActive(path)
                      ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-800 dark:text-white dark:ring-white/10"
                      : "text-slate-500 hover:bg-white/70 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                  )}
                >
                  <Icon className="text-[0.9rem]" />
                  {label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-1.5 lg:flex">
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href="https://github.com/Bhanu-partap-13/30-Days-Of-CPP"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "ghost", size: "icon" })}
                    aria-label="View project on GitHub"
                  >
                    <FaGithub />
                  </a>
                </TooltipTrigger>
                <TooltipContent>View on GitHub</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                  >
                    {theme === "dark" ? <FaSun /> : <FaMoon />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{theme === "dark" ? "Light theme" : "Dark theme"}</TooltipContent>
              </Tooltip>

              <Link
                to="/day/01"
                className={cn(buttonVariants({ variant: "accent", size: "sm" }), "ml-1 px-4")}
              >
                Start learning
              </Link>
            </div>

            <div className="flex items-center gap-1 lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? <FaSun /> : <FaMoon />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
              >
                {isMenuOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
              </Button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-2xl shadow-slate-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/95 dark:shadow-black/40 lg:hidden"
          >
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  aria-current={isActive(path) ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-xl border px-3 text-sm font-semibold transition-colors",
                    isActive(path)
                      ? "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300"
                      : "border-slate-200/70 bg-slate-50/70 text-slate-600 hover:bg-slate-100 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.06]"
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-violet-600 shadow-sm dark:bg-slate-900 dark:text-violet-300">
                    <Icon />
                  </span>
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto]">
              <a
                href="https://github.com/Bhanu-partap-13/30-Days-Of-CPP"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
              >
                <FaGithub /> View on GitHub
              </a>
              <Link
                to="/day/01"
                className={cn(buttonVariants({ variant: "accent" }), "w-full px-6")}
              >
                Start learning
              </Link>
            </div>
          </div>
        )}
      </header>
    </TooltipProvider>
  );
};

export default Navbar;
