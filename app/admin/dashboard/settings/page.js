"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Settings() {
  const [defaultTheme, setDefaultTheme] = useState("dark");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem("defaultTheme", defaultTheme);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">Settings</h1>
            <Link href="/admin/dashboard" className="text-gray-300 hover:text-white">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Theme Management</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-white mb-4 font-medium">Default Website Theme</label>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="dark"
                    checked={defaultTheme === "dark"}
                    onChange={(e) => setDefaultTheme(e.target.value)}
                    className="w-5 h-5"
                  />
                  <span className="text-gray-300">🌙 Dark Mode (Default)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="light"
                    checked={defaultTheme === "light"}
                    onChange={(e) => setDefaultTheme(e.target.value)}
                    className="w-5 h-5"
                  />
                  <span className="text-gray-300">☀️ Light Mode</span>
                </label>
              </div>
            </div>

            <div className="pt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className="px-8 py-3 gradient-bg text-white rounded-lg font-semibold hover:opacity-90"
              >
                {saved ? "✓ Saved!" : "Save Settings"}
              </motion.button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Additional Settings</h3>
            <div className="space-y-4 text-gray-300">
              <p>• Users can toggle theme using the navbar button</p>
              <p>• Theme preference is stored in browser localStorage</p>
              <p>• Default theme applies to first-time visitors</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
