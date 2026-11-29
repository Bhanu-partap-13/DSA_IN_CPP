import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { SiBuymeacoffee } from "react-icons/si";
import { BrandLogo } from "../brand/BrandLogo";

const footerGroups = [
  {
    title: "Learn",
    links: [
      { label: "30-day curriculum", to: "/#curriculum" },
      { label: "DSA topics", to: "/all-topics" },
      { label: "OOP lectures", to: "/oops" },
      { label: "Practice problems", to: "/problems" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "LeetCode solutions", to: "/leetcode" },
      { label: "Codeforces solutions", to: "/codeforces" },
      { label: "Arrays", to: "/topics/Array" },
      { label: "Searching", to: "/topics/Search" },
    ],
  },
  {
    title: "Topics",
    links: [
      { label: "Trees", to: "/topics/Tree" },
      { label: "Graphs", to: "/topics/Graphs" },
      { label: "Linked lists", to: "/topics/LinkedList" },
      { label: "Stacks & queues", to: "/topics/Stacks" },
    ],
  },
  {
    title: "Project",
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Bhanu-partap-13/30-Days-Of-CPP",
      },
      {
        label: "Read the README",
        href: "https://github.com/Bhanu-partap-13/30-Days-Of-CPP#readme",
      },
      {
        label: "Contributors",
        href: "https://github.com/Bhanu-partap-13/30-Days-Of-CPP/graphs/contributors",
      },
      {
        label: "MIT license",
        href: "https://github.com/Bhanu-partap-13/30-Days-Of-CPP/blob/main/LICENSE",
      },
    ],
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Bhanu-partap-13", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bhanu-partap-a49084274/",
    icon: FaLinkedinIn,
  },
  { label: "Twitter", href: "https://twitter.com/bhanupartap59", icon: FaTwitter },
  {
    label: "Buy me a coffee",
    href: "https://buymeacoffee.com/bhanupartap13",
    icon: SiBuymeacoffee,
  },
];

function FooterLink({ link }) {
  const className =
    "group inline-flex w-fit items-center text-[0.95rem] leading-6 text-slate-400 transition-colors duration-200 hover:text-violet-300 focus-visible:text-violet-300";

  if (link.to) {
    return (
      <Link to={link.to} className={className}>
        {link.label}
      </Link>
    );
  }

  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
    </a>
  );
}

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-violet-500/10 bg-slate-950 text-white">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(124,58,237,0.13),transparent_32%),radial-gradient(circle_at_88%_100%,rgba(79,70,229,0.1),transparent_30%)]" />
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

    <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.65fr_repeat(4,minmax(0,1fr))] lg:gap-x-12 xl:gap-x-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="group inline-flex" aria-label="Loopcraft home">
            <BrandLogo
              inverse
              className="[&>span:first-child]:transition-transform [&>span:first-child]:duration-200 group-hover:[&>span:first-child]:scale-105 [&>span:last-child>span:first-child]:text-xl"
            />
          </Link>

          <p className="mt-6 max-w-sm text-base leading-7 text-slate-400">
            Build strong C++ foundations, explore data structures, and sharpen problem-solving
            skills through a focused collection of lessons and real solutions.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            All 30 days published
          </div>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.025] text-base text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-violet-200 focus-visible:border-violet-400 focus-visible:text-violet-200"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-100">
              {group.title}
            </h2>
            <nav className="mt-6 flex flex-col gap-3" aria-label={`${group.title} footer links`}>
              {group.links.map((link) => (
                <FooterLink key={link.label} link={link} />
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-violet-400/10 pt-7 text-sm text-slate-500 sm:mt-20 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
        <p>&copy; {new Date().getFullYear()} Bhanu Partap. Open source under the MIT License.</p>
        <p className="text-slate-600">Built for learners. Shaped by consistent practice.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
