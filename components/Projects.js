"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data.projects || []))
      .catch(() => {
        // Fallback data
        setProjects([
          {
            title: "FinTech Dashboard",
            description: "Real-time financial analytics platform with advanced data visualization",
            tech: ["Next.js", "Node.js", "PostgreSQL"],
            image: "bg-gradient-to-br from-green-600 to-teal-600",
          },
          {
            title: "E-Commerce Platform",
            description: "Scalable online marketplace with payment integration and inventory management",
            tech: ["React", "Node.js", "MongoDB"],
            image: "bg-gradient-to-br from-orange-600 to-red-600",
          },
          {
            title: "SaaS Application",
            description: "Cloud-based project management tool with real-time collaboration",
            tech: ["Next.js", "Tailwind", "REST API"],
            image: "bg-gradient-to-br from-blue-600 to-purple-600",
          },
          {
            title: "Healthcare Portal",
            description: "Patient management system with secure data handling and telemedicine features",
            tech: ["React", "Node.js", "PostgreSQL"],
            image: "bg-gradient-to-br from-pink-600 to-rose-600",
          },
          {
            title: "Real Estate Platform",
            description: "Property listing website with advanced search and virtual tours",
            tech: ["Next.js", "MongoDB", "Maps API"],
            image: "bg-gradient-to-br from-indigo-600 to-blue-600",
          },
          {
            title: "Social Media App",
            description: "Community platform with real-time messaging and content sharing",
            tech: ["React", "Node.js", "WebSocket"],
            image: "bg-gradient-to-br from-purple-600 to-pink-600",
          },
        ]);
      });
  }, []);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Showcasing our latest work and innovations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className={`h-48 ${project.image} flex items-center justify-center relative overflow-hidden`}>
                <motion.div
                  className="text-white text-6xl opacity-50"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  💻
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 dark:bg-white/10 rounded-full text-sm text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
