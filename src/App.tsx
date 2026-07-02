/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import Header from "./components/Header";
import BlogPost from "./components/BlogPost";
import AuthorCard from "./components/AuthorCard";
import CommentSection from "./components/CommentSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F1115]" id="app-root">
      {/* Editorial Navigation Header */}
      <Header />

      {/* Main Blog Core Layout */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="animated-content-wrapper"
        >
          {/* Main Essay Section */}
          <BlogPost />

          {/* Author Showcase Card */}
          <div className="max-w-2xl mx-auto my-16">
            <AuthorCard />
          </div>

          {/* Local Interactive Discussions */}
          <div className="max-w-2xl mx-auto">
            <CommentSection />
          </div>
        </motion.div>
      </main>

      {/* Understated Editorial Footer */}
      <Footer />
    </div>
  );
}
