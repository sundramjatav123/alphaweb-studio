"use client";

import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: "🌐",
      title: "Web Development",
      description: "Custom websites built with modern frameworks for optimal performance and user experience.",
    },
    {
      icon: "⚡",
      title: "Full-Stack Development",
      description: "End-to-end solutions from frontend to backend, databases, and cloud infrastructure.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces designed to engage users and drive conversions.",
    },
    {
      icon: "🔌",
      title: "API Development",
      description: "Robust RESTful APIs and GraphQL services for seamless data integration.",
    },
    {
      icon: "🛒",
      title: "E-commerce Development",
      description: "Scalable online stores with secure payment processing and inventory management.",
    },
    {
      icon: "🚀",
      title: "Website Optimization",
      description: "Performance tuning, SEO optimization, and speed enhancements for existing sites.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group glass-effect dark:glass-effect glass-light p-8 rounded-2xl hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300 cursor-pointer"
            >
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
