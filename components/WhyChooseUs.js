"use client";

import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "⚡",
      title: "Fast Performance",
      description: "Lightning-fast load times and optimized code for the best user experience.",
    },
    {
      icon: "🏗️",
      title: "Modern Architecture",
      description: "Built with the latest technologies and best practices for maintainability.",
    },
    {
      icon: "📈",
      title: "Scalable Backend",
      description: "Infrastructure designed to grow with your business needs.",
    },
    {
      icon: "✨",
      title: "Clean UI/UX",
      description: "Beautiful, intuitive designs that users love to interact with.",
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Why Choose <span className="gradient-text">Us</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            What sets us apart from the competition
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="text-center glass-effect dark:glass-effect glass-light p-8 rounded-2xl hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300"
            >
              <motion.div
                className="text-6xl mb-4"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
