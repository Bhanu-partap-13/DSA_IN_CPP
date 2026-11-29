import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiFileText } from "react-icons/fi";
import CodeBlock from "../../components/common/CodeBlock";
import Loader from "../../components/common/Loader";
import contentIndex from "../../data/contentIndex.json";

const OopsLectureFiles = () => {
  const { lectureName } = useParams();
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lectureFiles = (contentIndex?.oops?.[lectureName] || []).filter((fileName) =>
      fileName.toLowerCase().endsWith(".cpp")
    );

    setFiles(lectureFiles);
    if (lectureFiles.length > 0) {
      setSelectedFile(lectureFiles[0]);
    }
    setLoading(false);
  }, [lectureName]);

  useEffect(() => {
    const loadFileContent = async () => {
      if (!selectedFile) {
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(`/OOPS/${lectureName}/${selectedFile}?t=${Date.now()}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const content = await response.text();
        setFileContent(content);
      } catch (error) {
        console.error("Error loading file content:", error);
        setFileContent(
          `// Error loading file: ${selectedFile}\n// Please check if the file exists at /OOPS/${lectureName}/${selectedFile}`
        );
      } finally {
        setLoading(false);
      }
    };

    loadFileContent();
  }, [lectureName, selectedFile]);

  if (loading && files.length === 0) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/oops"
            className="mb-4 inline-flex items-center font-medium text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200"
          >
            <FiArrowLeft className="mr-2" />
            Back to OOP Lectures
          </Link>
          <h1 className="text-3xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white md:text-4xl">
            {lectureName}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {files.length} {files.length === 1 ? "file" : "files"} available
          </p>
        </motion.div>

        {files.length === 0 ? (
          <div className="py-20 text-center text-lg text-slate-500 dark:text-slate-400">
            No files available for this lecture.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="mb-4 text-lg font-semibold text-slate-950 dark:text-white">Files</h2>
                <div className="max-h-[calc(100vh-200px)] space-y-2 overflow-y-auto">
                  {files.map((file) => (
                    <button
                      key={file}
                      onClick={() => setSelectedFile(file)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center ${
                        selectedFile === file
                          ? "bg-violet-50 font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"
                          : "text-slate-700 hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[0.05] dark:hover:text-violet-300"
                      }`}
                    >
                      <FiFileText className="mr-2 flex-shrink-0" />
                      <span className="truncate">{file}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="mb-4 text-xl font-semibold text-slate-950 dark:text-white">
                  {selectedFile}
                </h2>
                {loading ? (
                  <div className="text-center py-10">
                    <Loader />
                  </div>
                ) : fileContent ? (
                  <CodeBlock code={fileContent} language="cpp" fileName={selectedFile} />
                ) : (
                  <div className="py-12 text-center text-slate-500 dark:text-slate-400">
                    Select a file to view its content
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OopsLectureFiles;
