"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    blogs: 0,
    faqs: 0,
  });
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const userData = localStorage.getItem("adminUser");

    if (!token) {
      router.push("/admin");
      return;
    }

    setUser(JSON.parse(userData));

    // Fetch stats
    Promise.all([
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/blog").then((r) => r.json()),
      fetch("/api/faq").then((r) => r.json()),
    ]).then(([projects, blogs, faqs]) => {
      setStats({
        projects: projects.projects?.length || 0,
        blogs: blogs.articles?.length || 0,
        faqs: faqs.faqs?.length || 0,
      });
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    router.push("/admin");
  };

  const menuItems = [
    { title: "Blog Posts", count: stats.blogs, href: "/admin/dashboard/blog", icon: "📝", color: "from-blue-600 to-purple-600" },
    { title: "Projects", count: stats.projects, href: "/admin/dashboard/projects", icon: "💼", color: "from-purple-600 to-pink-600" },
    { title: "FAQs", count: stats.faqs, href: "/admin/dashboard/faq", icon: "❓", color: "from-pink-600 to-red-600" },
    { title: "Settings", count: "—", href: "/admin/dashboard/settings", icon: "⚙️", color: "from-green-600 to-teal-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h2>
          <p className="text-gray-400">Manage your website content</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Link href={item.href}>
                <div className={`bg-gradient-to-br ${item.color} p-6 rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-all`}>
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-3xl font-bold text-white">{item.count}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/admin/dashboard/blog"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center"
            >
              + New Blog Post
            </Link>
            <Link
              href="/admin/dashboard/projects"
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-center"
            >
              + New Project
            </Link>
            <Link
              href="/admin/dashboard/faq"
              className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-center"
            >
              + New FAQ
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
