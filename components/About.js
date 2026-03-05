"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About <span className="gradient-text">AlphaWeb Studio</span>
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              Innovating Digital Experiences
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              At AlphaWeb Studio, we're passionate about transforming ideas into powerful digital solutions. Our mission is to deliver cutting-edge web applications that combine stunning design with exceptional performance.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              We specialize in modern web technologies, focusing on scalability, speed, and user experience. From startups to enterprises, we build digital products that drive growth and innovation.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { value: "50+", label: "Projects" },
                { value: "30+", label: "Clients" },
                { value: "5+", label: "Years" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-gray-500 dark:text-gray-400 mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glass-effect dark:glass-effect glass-light p-8 rounded-2xl">
              <div className="space-y-4">
                {[
                  { color: "green", text: "Innovation-Driven Development" },
                  { color: "blue", text: "Performance-First Architecture" },
                  { color: "purple", text: "Modern Tech Stack" },
                  { color: "pink", text: "Scalable Solutions" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className={`w-3 h-3 bg-${item.color}-500 rounded-full animate-pulse`}></div>
                    <span className="text-gray-700 dark:text-gray-300">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
