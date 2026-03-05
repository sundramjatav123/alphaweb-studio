"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Blog() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => setArticles(data.articles || []))
      .catch(() => {
        // Fallback data
        setArticles([
          {
            title: "Getting Started with Next.js 14",
            excerpt: "Learn how to build modern web applications with the latest Next.js features and App Router.",
            date: "March 1, 2026",
            category: "Tutorial",
            readTime: "5 min read",
          },
          {
            title: "Why Tailwind CSS is Perfect for Modern Web Development",
            excerpt: "Discover how utility-first CSS can speed up your development workflow and improve consistency.",
            date: "February 28, 2026",
            category: "Design",
            readTime: "4 min read",
          },
          {
            title: "Building Scalable APIs with Node.js",
            excerpt: "Best practices for creating robust, performant backend services that scale with your business.",
            date: "February 25, 2026",
            category: "Backend",
            readTime: "7 min read",
          },
        ]);
      });
  }, []);

  return (
    <section id="blog" className="py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Latest <span className="gradient-text">Blog Posts</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Insights and tutorials on modern web development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"
            >
              <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center relative overflow-hidden">
                <motion.div
                  className="text-white text-6xl opacity-50"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  📝
                </motion.div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-600/30 text-purple-600 dark:text-purple-300 rounded-full text-sm">
                    {article.category}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:gradient-text transition-all">
                  {article.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{article.date}</span>
                  <span className="text-purple-600 dark:text-purple-400 font-semibold group-hover:text-purple-500">
                    Read More →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
