import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import contentIndex from "../../data/contentIndex.json";

const OopsLectures = () => {
  const lectures = Object.keys(contentIndex?.oops || {}).sort((a, b) =>
    a.localeCompare(b, "en", { numeric: true, sensitivity: "base" })
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-2xl text-white shadow-xl shadow-violet-500/20 ring-1 ring-white/15">
            <FiBookOpen />
          </div>
          <h1 className="mb-2 text-3xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white md:text-4xl">
            OOP Lectures
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {lectures.length} {lectures.length === 1 ? "lecture" : "lectures"} available
          </p>
        </motion.div>

        {lectures.length === 0 ? (
          <div className="py-20 text-center text-lg text-slate-500 dark:text-slate-400">
            No OOP lectures available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lectures.map((lecture, index) => {
              const fileCount = contentIndex.oops[lecture]?.length || 0;
              return (
                <motion.div
                  key={lecture}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={`/oops/${lecture}`}
                    className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                  >
                    <div className="relative min-h-36 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-violet-300 group-hover:shadow-xl group-hover:shadow-violet-500/10 dark:border-slate-800 dark:bg-slate-900 dark:group-hover:border-violet-500/50">
                      <div className="pointer-events-none absolute -bottom-16 -right-12 h-32 w-32 rounded-full bg-violet-500/20 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
                      <h2 className="relative mb-2 text-xl font-semibold tracking-[-0.03em] text-slate-950 transition-colors duration-200 group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-300">
                        {lecture}
                      </h2>
                      <p className="relative text-sm text-slate-500 dark:text-slate-400">
                        {fileCount} {fileCount === 1 ? "file" : "files"}
                      </p>
                      <div className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-violet-500 via-indigo-400 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OopsLectures;
