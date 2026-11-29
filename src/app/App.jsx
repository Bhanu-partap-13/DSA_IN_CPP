import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import RouteScrollManager from "../components/layout/RouteScrollManager";
import Loader from "../components/common/Loader";
import { ThemeProvider } from "./providers/ThemeProvider";

// Lazy load pages
const Home = React.lazy(() => import("../features/home/HomePage"));
const Day = React.lazy(() => import("../features/curriculum/DayPage"));
const AllTopics = React.lazy(() => import("../features/topics/TopicsIndexPage"));
const Topics = React.lazy(() => import("../features/topics/TopicDetailPage"));
const Leetcode = React.lazy(() => import("../features/solutions/LeetcodePage"));
const Problems = React.lazy(() => import("../features/solutions/ProblemsPage"));
const Codeforces = React.lazy(() => import("../features/solutions/CodeforcesPage"));
const OopsLectures = React.lazy(() => import("../features/oops/OopsIndexPage"));
const OopsLectureFiles = React.lazy(() => import("../features/oops/OopsLecturePage"));

function App() {
  return (
    <ThemeProvider>
      <Router>
        <RouteScrollManager />
        <div className="flex min-h-screen flex-col bg-white transition-colors duration-300 dark:bg-slate-950">
          <Navbar />
          <Toaster />
          <main className="flex-1 pt-20">
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/day/:dayId" element={<Day />} />
                <Route path="/all-topics" element={<AllTopics />} />
                <Route path="/topics/:topicName" element={<Topics />} />
                <Route path="/leetcode" element={<Leetcode />} />
                <Route path="/leetcode/:solutionSlug" element={<Leetcode />} />
                <Route path="/problems" element={<Problems />} />
                <Route path="/codeforces" element={<Codeforces />} />
                <Route path="/oops" element={<OopsLectures />} />
                <Route path="/oops/:lectureName" element={<OopsLectureFiles />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;

// 30 Days of C++ - By bhanu partap - learn more about me at https://github.com/Bhanu-partap-13
