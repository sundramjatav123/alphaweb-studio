"use client";

import { motion } from "framer-motion";

export default function TechStack() {
  const technologies = [
    { name: "Next.js", category: "Framework" },
    { name: "React", category: "Library" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "Node.js", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "REST APIs", category: "Integration" },
    { name: "TypeScript", category: "Language" },
  ];

  return (
    <section className="py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Technology <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Powered by cutting-edge technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 2 }}
              className="glass-effect dark:glass-effect glass-light p-6 rounded-xl text-center hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{tech.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tech.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
